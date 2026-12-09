# Functional Specification

> REBUILD artifact. Describe the product behavior required for parity. Do not include old screenshots, layouts, CSS, color or typography choices, design judgments, or visual references.

## Product goals and users

- Product goal: [What value does it provide?]
- User groups and permissions: [Who uses it and what can each role do?]
- Required outcomes: [Measurable or observable behaviors]

## Screens and routes

| Screen | Route | User goal | Access rules | Required states |
| --- | --- | --- | --- | --- |
| [Name] | [/path] | [Goal] | [Public, authenticated, role] | [Loading, empty, error, success, etc.] |

## Features and user flows

For each flow, list its starting condition, user actions, business rules, success result, failure behavior, and exit/navigation behavior.

### [Flow name]

1. [Starting condition]
2. [User action and system response]
3. [Business rule or validation]
4. [Success and failure outcomes]

## APIs and integrations

| Operation | Contract or endpoint | Input constraints | Authorization | Side effects |
| --- | --- | --- | --- | --- |
| [Operation] | [Existing contract] | [Validation] | [Required role/session] | [Data or external effects] |

## Data model and business rules

- Entities and relationships: [Existing models]
- Invariants: [Data integrity and lifecycle rules]
- Calculations, limits, and ordering: [Exact behavior]
- Error handling and retry rules: [Expected outcomes]

## Authentication and authorization

- Session behavior: [Login, logout, expiry, recovery]
- Protected actions: [Server-enforced access rules]
- Public and private routes: [Rules]

## Mandatory product and brand requirements

- Required language, names, legal text, or accessibility commitments: [List]
- Required experience constraints: [Behavior or content requirements only]

## Functional parity criteria

- [ ] [Route and deep-link behavior]
- [ ] [Critical user flow]
- [ ] [Permission behavior]
- [ ] [Form validation and failure recovery]
- [ ] [Data state and persistence]
- [ ] [Existing business test]

## Existing business tests

| Test or command | Behavior covered | Current status |
| --- | --- | --- |
| [Name/command] | [Business behavior] | [Observed result or not run] |

## Unknowns

- [Question or observed gap. Do not invent an answer.]
