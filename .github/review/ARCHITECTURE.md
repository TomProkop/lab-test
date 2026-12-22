# Warehouse Management engineering guide

Use this guide to review pull requests alongside the repository's own specs and code. The specs
under `docs/design/` define required behavior; existing project conventions define where changes
belong.

## Repository structure

- `WarehouseManagement.slnx` is the root solution. Read each project's `<ProjectType>` and follow
  the existing project structure instead of inferring ownership from names alone.
- Dataverse tables, columns, relationships and choices belong in `Solutions.DataModel`.
- Plugins and Dataverse workflows belong in `Solutions.Logic`; plugin source belongs in
  `Plugins.*`.
- Forms, views, model-driven apps, code apps and form scripts belong in `Solutions.UI` and its
  referenced UI projects.
- Roles belong in `Solutions.Security`; connectors belong in `Solutions.Connectors`.
- `Packages.Main` composes the solutions and reference data. Its project references determine
  package import order.
- A component has one owner. A solution that uses a table references it as existing; it does not
  define a second copy.

## Behavior and security

- Dataverse plugins enforce stock rules for every client. The UI may give early feedback, but the
  server remains authoritative and the UI must display server errors accurately.
- Stock validation runs on transaction creation before the operation; stock updates happen in the
  same database transaction. Transaction updates must not move stock a second time.
- Security roles follow the manager and worker personas and grant only the table privileges and
  access depth their workflows require.
- Do not introduce secrets into source, generated solution files or workflow logs. Deployment
  authentication uses the repository's existing workload identity and connection patterns.

## Specs and tests

- Use `docs/design/lab-1-data-model.md` through `lab-5-external-data-and-background-processing.md`
  as the acceptance criteria for their respective areas.
- Tests should assert exact behavior, including the stock quantity and the server's error text.
  Do not weaken assertions or remove coverage of behavior changed in the same pull request.
- Server rules have plugin tests, client scripts have Jest tests, and UI flows use Reqnroll and
  Playwright. Follow the existing test project and selector patterns.
- The normal local validation is `dotnet build WarehouseManagement.slnx`; run focused tests when
  a change affects their behavior.

## Review focus

Look for behavior that conflicts with a spec, a rule duplicated in the wrong layer, weakened tests,
excessive access, or a component defined in the wrong solution. Report only actionable issues that
could cause incorrect behavior, data exposure, or a broken deployment. Do not repeat build/test
failures, or comment on style and formatting.
