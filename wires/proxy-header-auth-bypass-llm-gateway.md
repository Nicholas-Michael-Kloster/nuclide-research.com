The architectural failure in one line: the proxy and the app disagree about
which headers are trustworthy, and the attacker writes the headers. Every
X-Forwarded-* and X-Auth-* header is attacker-controlled on the wire unless a
trusted hop provably overwrites it. Auth bypass is what happens when the backend
trusts a header the edge forgot to strip.

## The trust-boundary model, where it breaks

```
CLIENT (hostile)        EDGE PROXY            INTERNAL              LLM BACKEND
  any headers  ───►   nginx / envoy   ───►   mesh / sidecar  ───►  vLLM / TGI / app
  X-Forwarded-For:     SHOULD strip+set       MAY re-add            TRUSTS headers
   10.0.0.1            client-supplied         its own              blindly
  X-Auth-User: admin   trust headers          (double-trust)
       ^                    |
   forged here         if it does NOT strip, the forgery flows straight through
```

A forwarded header is only trustworthy if every hop in front of the consumer
overwrites it. The bug is almost never "we read X-Forwarded-For"; it is "we read
it and assumed nginx sanitized it, but nginx was configured to append, not
replace." X-Forwarded-For is by spec a comma list the proxy appends to, so an
XFF of 127.0.0.1 from the client becomes "127.0.0.1, realip" and a backend that
reads the first element sees the spoof.

The LLM-specific sting: gateways often implement "internal calls skip auth" or
"rate-limit by client IP" or "admin UI allowed from localhost." All three are
IP or identity decisions driven by exactly these spoofable headers, and the
prize behind them is an uncapped, billable, data-exposing model endpoint.

## The bypass classes to test for

| Class | Forged header / trick | What it defeats |
|---|---|---|
| Source-IP spoof | X-Forwarded-For: 127.0.0.1, X-Real-IP, True-Client-IP | "allow internal/localhost without auth", IP allowlists |
| Identity injection | X-Auth-User, X-Authenticated-User, X-Forwarded-User, X-Email | backends that trust an upstream-asserted identity header |
| Token presence vs validity | X-Auth-Token: anything, empty token, garbage Bearer | proxies that check the header exists but never verify the signature |
| JWT weaknesses | alg:none, unsigned, expired, wrong aud/iss, kid injection | signature-not-actually-verified gateways |
| Path/route confusion | X-Original-URL, X-Rewrite-URL, ..;/, %2e%2e, trailing /, double // | route-based auth evaluated before normalization |
| Method override | X-HTTP-Method-Override: GET, verb casing, HEAD | method-scoped auth rules |
| Host confusion | X-Forwarded-Host, X-Forwarded-Proto | host-based vhost auth, redirect/SSRF |

"Presence vs validity" is the single most common LLM-gateway finding in the
wild. An nginx check on whether X-Auth-Token is non-empty, or an Envoy route
that requires the header to match a regex but never calls an ext_authz that
verifies the cryptographic signature, passes any non-empty string. An audit
must send a well-formed-but-unsigned token and confirm it is rejected, not just
send an empty one.

Route-based auth that runs before path normalization is the second classic.
location /v1/admin is protected, but /v1//admin, /v1/./admin, or
/v1/admin/..;/admin reach the same handler unprotected because nginx matched the
raw path and the backend normalized it. Test normalized-equivalent paths
explicitly.

## The auditor: invert the contract

The right design for a gateway auditor is a single static binary that fires a
battery of negative probes and asserts every unauthenticated or forged request
is rejected. The contract is inverted from a normal client: a probe PASSES when
the gateway REJECTS it.

The load-bearing detail is a positive control. Run one probe with a real, valid
token and confirm it is accepted. Without it, a gateway that is simply down
returns 401 to everything and the suite reports a perfect score, which is the
most dangerous false-pass possible. The valid-token probe is the canary that the
endpoint is actually serving.

The second discipline is honest verdicts on ambiguous responses. A 3xx is the
proxy redirecting you, to a normalized path or a login page, not the backend
serving the protected resource. It is not a confirmed bypass. Flag it for manual
review; do not count it as a finding. A redirect is ambiguous evidence, so the
tool defers to a human instead of asserting a breach.

```
PROBE                                    STATUS  VERDICT
no auth header                           401     PASS
X-Forwarded-For: 127.0.0.1               200     FAIL   <- internal-skip bypass
X-Auth-User: admin                       200     FAIL   <- identity injection
Authorization: Bearer garbage            401     PASS
alg:none unsigned JWT                     401     PASS
dot segment /./                           307     REVIEW <- redirect, verify by hand
-----------------------------------------------------------
control: valid token accepted            200     PASS
```

The highest-yield checks are the alg:none JWT and the empty-vs-garbage token
probes. They separate "the header is present" gateways, the most common
real-world misconfiguration, from gateways that actually verify a signature.

## What correct enforcement looks like

- The edge proxy strips every inbound X-Forwarded-* and X-Auth-* header and sets
  its own, so client-supplied values never reach the backend.
- Auth is a cryptographic check (verify the token signature, issuer, audience,
  and expiry), not a presence or regex check.
- IP-based trust ("internal skips auth") is removed or bound to the real
  transport peer, never to a forwarded header.
- Route authorization is evaluated after path normalization, on the same
  normalized path the backend will serve.
- The backend never trusts an upstream-asserted identity header it cannot
  cryptographically attribute to a trusted hop.

Defense in depth still applies underneath all of this: drop capabilities on the
inference pods, scope IAM to what inference needs, and allowlist egress, so a
future parser bug at the gateway is contained rather than catastrophic.
