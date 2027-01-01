# Go generator overrides

`model_simple.mustache` is copied from OpenAPI Generator **7.11.0** (the version
pinned in `openapitools.json`):

https://github.com/OpenAPITools/openapi-generator/blob/v7.11.0/modules/openapi-generator/src/main/resources/go/model_simple.mustache

The only customization validates required, non-nullable inline string enums in
`UnmarshalJSON`, immediately after checking required fields. Upstream represents
these enum properties as plain Go strings; without validation, different `oneOf`
branches accept the same JSON even when their `type` enums are disjoint.

This fixes both contract pricing unions without changing exported model types,
rejecting additional properties, skipping required-field validation, or changing
`oneOf` to first-match behavior. Regeneration applies the same schema constraint
to other required inline string enums as well. Optional and nullable enums are
unchanged.

`generate.sh` passes this directory to the Go generator only. To regenerate only
Go using the repository-pinned generator (from the repository root):

```sh
npx @openapitools/openapi-generator-cli generate \
  -g go -t templates/go \
  --git-user-id vayucode --git-repo-id vayu-sdks/go \
  --additional-properties=prependFormOrBodyParameters=true,disallowAdditionalPropertiesIfNotPresent=false,enumClassPrefix=true,isGoSubmodule=true,withGoMod=false \
  -o go/openapi -i open-api-files/open-api.yaml
```

Apply the Go artifact cleanup in `generate.sh` after standalone generation. When
upgrading the generator, rebase this small customization onto the upstream
version and run `cd go && go test ./...`.
