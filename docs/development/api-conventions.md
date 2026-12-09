# Convenções da API

## Contrato de erros (RFC 9457)

Content-Type: `application/problem+json`.

Campos: type, title, status, detail, instance, code, requestId, errors (quando aplicável).

Códigos: BAD_REQUEST, VALIDATION_ERROR, UNAUTHENTICATED, FORBIDDEN, NOT_FOUND, CONFLICT, PAYLOAD_TOO_LARGE, UNSUPPORTED_MEDIA_TYPE, RATE_LIMIT_EXCEEDED, INTERNAL_ERROR, SERVICE_UNAVAILABLE.
