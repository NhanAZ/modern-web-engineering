# Human-facing writing style

Read this guide before creating, editing, reviewing, translating, or generating text for people. It covers project documentation, agent instructions, website copy, source comments, runtime messages, diagnostics, reports, and structured content rendered to users.

These conventions describe this project. They are not a general grammar standard or a way to identify who wrote a passage. Review patterns as editing signals, then decide from context.

## Authority and evidence

Preserve user requirements, product facts, technical contracts, legal text, and the conventions of the target language. Apply this project's explicit rules when they fit. External style guides provide context and must not override a project decision without a reason.

Use one canonical source for facts that appear in more than one format. Edit the source data or template when rendered text is generated. Do not change facts, APIs, schemas, identifiers, or localization placeholders as a side effect of copy editing.

The references below have different roles:

- [Google Developer Documentation Style Guide](https://developers.google.com/style) is an editorial guide for technical documentation. It says to follow project-specific guidance first and favors clarity and consistency. Its punctuation recommendations are not this project's rules.
- [Google's short-sentences lesson](https://developers.google.com/tech-writing/one/short-sentences) supports focusing a sentence on its main idea. It does not set a sentence-length limit for this project.
- The [Microsoft Writing Style Guide](https://learn.microsoft.com/en-us/style-guide/welcome/) is another corporate editorial reference. Its pages were discoverable during review, but direct access returned an authorization notice, so no unique project requirement depends on its unavailable details.
- The [GitHub Flavored Markdown specification](https://github.github.com/gfm/) defines markup parsing. It is a syntax specification, not a voice guide. [GitHub's writing documentation](https://docs.github.com/en/get-started/writing-on-github) explains supported authoring features.
- The [GOV.UK error-message guidance](https://design-system.service.gov.uk/components/error-message/) describes tested form-error practices in that service context, such as matching an error to its field and helping people recover. Use the principle when relevant, not the component as a universal copy template.
- The Wikipedia page on [signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) is community editorial guidance. Its patterns can appear in human writing and do not prove authorship.
- The 2025 [Science Advances vocabulary study](https://doi.org/10.1126/sciadv.adt3813) analyzed more than 15 million biomedical abstracts. Its excess-word method estimates corpus-level change. It is not a sentence-level detector and does not make a particular word evidence of AI authorship.
- The 2025 CHI paper [Can AI writing be salvaged?](https://doi.org/10.1145/3706598.3713559) studies editing as part of AI writing support. Its findings are limited to the study tasks and participants. They do not validate a universal list of forbidden sentence patterns.
- [Humanizer](https://github.com/blader/humanizer) is an optional community editing skill with an MIT license. It draws on editorial observations and is not a research authority. Do not install it automatically or accept its rewrites without checking facts and project conventions. If it is unavailable, edit directly.

## Voice and structure

Write like a competent, modest maintainer. Be natural, respectful, and technically precise.

- Prefer active voice, concrete words, and direct verbs.
- State what the software does, requires, changes, or has verified.
- Keep one main idea per sentence when that makes the result easier to follow. Do not enforce fixed sentence, paragraph, or document lengths.
- Keep technical terms consistent. Do not swap an accurate term for an unrelated synonym just to avoid repetition.
- Use passive voice when the actor is unknown or unimportant, or when the object needs emphasis. Do not use it to hide responsibility.
- Use sentence case for prose headings unless an official name or established convention calls for another form.
- Match detail to the reader's task. Preserve uncertainty, qualifications, caveats, and technical distinctions.
- Avoid filler, inflated praise, generic openings, repeated conclusions, unnecessary transitions, and explanations of obvious actions.
- Do not invent maintainer opinions, user feedback, adoption, benchmarks, security claims, emotions, or personal experience.
- Keep routine updates short. Add detail for incidents, audits, compatibility work, security reviews, and releases when it helps someone make a decision.

## Review signals for generated-looking prose

These patterns are prompts to review clarity and evidence. They are not a banned-word list or proof of AI authorship.

### Vocabulary and claims

Review unsupported praise and inflated terms such as `revolutionary`, `groundbreaking`, `powerful`, `robust`, `seamless`, `comprehensive`, `innovative`, `transformative`, `industry-leading`, and `unparalleled`. Keep a term when it names a specific, relevant, supported property. Prefer the fact over an adjective.

Review stock phrases such as `delve into`, `unlock the potential`, `harness the power`, `leverage`, `elevate`, `navigate the landscape`, `plays a pivotal role`, and `provides a holistic approach`. Use ordinary verbs such as `use`, `read`, `build`, `run`, `store`, `filter`, and `compare` when they are accurate. Do not replace words mechanically with synonyms.

Remove claims about popularity, trust, influence, security, or historical importance when no source supports them. Do not invent testimonials, community consensus, metrics, or maintainer opinions.

### Sentence patterns

Review rhetorical contrasts such as `This is not just X. It is Y.`, `This is not about X. It is about Y.`, and `Not only X, but also Y.` Review forced groups of three, repeated negative parallelism, rhetorical questions answered immediately, empty participial clauses, and repeated transitions such as `Moreover` or `Furthermore`.

Keep these structures when they express a real comparison, condition, exception, or causal relationship. Remove them when they only add emphasis. Preserve technical facts when rewriting.

### Document structure

Choose a structure that helps the reader. Review excessive headings, a heading for every short paragraph, bold labels on every list item, forced lists, redundant summaries, decorative alerts, and repeated `Overview`, `Benefits`, `Conclusion`, or `Next steps` sections. Do not remove useful structure from a complex document just to shorten it.

## English and Vietnamese

Apply the same principles in both languages while following each language's grammar and normal usage.

For English, prefer ordinary, precise wording over formal filler. Contractions are acceptable in an approachable product voice. Keep labels short when space matters.

For Vietnamese, preserve accents and diacritics. Avoid literal English sentence structures, unnecessary nominalizations, and phrases such as `Trong bối cảnh công nghệ ngày càng phát triển`, `Không chỉ giúp ... mà còn ...`, `Mang đến trải nghiệm liền mạch`, and `Đây là minh chứng rõ ràng cho` when they add no specific meaning. Do not treat these as an absolute blacklist. Keep established technical terms when translation would be unclear. Do not translate existing content unless the task requests translation or localization.

For localized text, preserve message keys, placeholders, plural rules, accessibility labels, and locale-specific formatting. Check the rendered text for wrapping and truncation when a change affects length.

## Website copy and software descriptions

Write for the reader's task. Use short, specific labels and messages. Avoid generic slogans, unsupported benefits, duplicate headings and subtitles, unnecessary implementation details, and prompt instructions exposed in the interface.

State the actual empty, loading, error, success, pricing, authentication, and demo behavior. Mark sample data and simulated actions where people could mistake them for real service behavior. Do not invent functions to make copy sound complete.

When editing software descriptions, retain the source-backed purpose, type, supported platforms, distinctions, and limitations. Do not copy upstream marketing claims without checking them. Report factual inconsistencies separately instead of silently rewriting the underlying record.

## Runtime messages and diagnostics

Treat UI strings, player messages, command responses, logs, exceptions, CLI output, workflow notices, and diagnostics as human-facing text.

State one clear problem and an actionable next step when one exists. Explain the cause when it helps the reader decide what to do. Avoid blame, vague apologies, artificial enthusiasm, and generic success messages.

Keep useful paths, versions, status codes, error codes, identifiers, timestamps, and logger metadata. Do not change external error strings, protocol text, or machine-readable output without checking compatibility. Source syntax is not prose.

Choose a full sentence or a short label for the context. Labels are useful in structured summaries, help output, tables, and compact status fields. Do not add or remove a label solely to change punctuation.

## Source comments

Use comments to explain intent, invariants, compatibility, security, concurrency, external limits, failure behavior, performance, or a non-obvious choice. Document public API behavior and failure contracts when callers need them.

Remove comments that repeat the code. Do not add comments only to increase coverage, and do not remove useful maintenance or safety context.

Review comments for filler, prompt residue, repeated explanations, vague confidence, and claims the code cannot support. Keep a comment when it documents useful intent or a non-obvious constraint.

## Punctuation

Apply these rules to authored English and Vietnamese project prose, including documentation, comments, release notes, issues, pull requests, website copy, runtime messages, and diagnostics.

Prefer clear sentence structure over punctuation-heavy writing. Use punctuation to clarify meaning, not to create emphasis, artificial rhythm, or unnecessary structure.

### Dashes and hyphens

- Do not use Unicode em dashes (`U+2014`) or en dashes (`U+2013`) as sentence punctuation.
- Rewrite the sentence using a period, comma, conjunction, or short parenthetical phrase when appropriate.
- Use the ASCII hyphen (`U+002D`) for compound words, unambiguous ranges, or compact separators where a hyphen is appropriate.
- Do not mechanically replace Unicode dashes with spaced hyphens, repeated hyphens, commas, or parentheses. Rewrite the sentence when its structure is the problem.
- Use words such as `from`, `to`, or `through` in English prose when a range could be ambiguous.
- Preserve hyphens, minus signs, and other symbols when they carry technical or mathematical meaning.

### Colons and labels

- Limit colons in ordinary prose. Prefer a complete sentence when a label merely introduces one explanation, result, problem, or action.
- Avoid unnecessary label-shaped sentences such as `Status: explanation`, `Result: details`, `Cause: explanation`, or `Next: action`.
- Write `The workflow is still pending.` instead of `Status: Pending.`
- Use colons when they help introduce a list, table, code example, quotation, or structured group of fields.
- Allow short labels in CLI help, compact status summaries, metadata, diagnostics, and other contexts where they improve scanability.
- Do not introduce or remove labels solely because of punctuation. Choose the structure that best serves the reader.

### Semicolons, commas, and sentence structure

- Avoid semicolons (`;`) in ordinary prose. Prefer separate sentences or a list when a sentence contains several independent thoughts.
- Use a comma with an appropriate conjunction when joining independent clauses in English. Do not replace a semicolon with a comma alone.
- Preserve conditions, exceptions, contrasts, and causal relationships when splitting or rewriting sentences.
- Keep one main idea per sentence when doing so improves clarity. Do not enforce a fixed sentence length.
- Avoid excessive commas, nested parentheses, and long interruptions within a sentence.
- Keep comma usage consistent with the grammar and conventions of the language being written.

### Quotation marks and apostrophes

- Use straight double quotation marks (`"`, `U+0022`) and straight apostrophes (`'`, `U+0027`) in authored prose by default.
- Avoid curly quotation marks and apostrophes (`U+2018`, `U+2019`, `U+201C`, and `U+201D`) unless required by the target language or preserved source material.
- Use inline code formatting for technical literals when appropriate instead of surrounding them with quotation marks.
- Preserve the exact contents of quoted literals, commands, identifiers, and user input. Do not introduce punctuation that changes their meaning.

### Other punctuation

- Use normal end punctuation for complete sentences. Omit unnecessary periods and colons from headings, navigation labels, button text, and short field labels.
- Use exclamation marks sparingly. Avoid artificial enthusiasm in routine documentation, status messages, and diagnostics.
- Use question marks for meaningful questions. Avoid rhetorical questions that merely introduce an explanation.
- Use ellipses only when they serve a clear purpose, such as indicating omitted material or an operation in progress.
- Avoid using slashes, ampersands, or repeated punctuation as substitutes for ordinary words in prose.
- Follow the spacing conventions of the target language. Do not transfer English-specific punctuation rules mechanically into Vietnamese or other translations.

### Scope and exceptions

These rules define the project's editorial style. They do not claim that Unicode dashes, semicolons, typographic quotation marks, or other punctuation are grammatically incorrect in all publications.

Apply the rules to human-facing text regardless of its storage format. A description in JSON, a string in TypeScript or PHP, and text rendered by an Astro or React component can all contain authored prose.

Preserve punctuation required by source code, markup, configuration syntax, regular expressions, commands, URLs, identifiers, version constraints, mathematical notation, official names, external metadata, licenses, legal text, and faithful quotations.

Do not normalize Vietnamese letters or diacritics to ASCII.

### Review

Review punctuation in context rather than relying on global character replacement.

Treat prohibited punctuation in authored prose as a style violation. Treat other patterns, such as frequent colons, parentheses, or commas, as prompts for editorial review rather than automatic errors.

Inspect rendered text when markup, HTML entities, Unicode escapes, or generated content can affect the visible result.

Do not bypass these rules by encoding prohibited punctuation or substituting equally distracting punctuation.

Do not rewrite correct technical content merely to reduce punctuation counts. Preserve meaning, factual accuracy, uncertainty, and technical precision.

The purpose of these rules is to produce clear, natural, restrained, and consistent project writing. Punctuation alone is not evidence that text was generated by AI.

## Markdown and structured content

Use Markdown for explanations and procedures. Use JSON or YAML when repeated facts have a machine consumer or validation requirement. Keep one canonical source for structured facts and preserve the project's current data architecture.

- Use inline code for literal paths, identifiers, commands, versions, and configuration keys where it helps readers distinguish them from prose.
- Use fenced code blocks with accurate language tags for copyable code, configuration, commands, logs, and output.
- Keep fences paired. Use a longer outer fence or tildes for nested examples.
- Use headings, lists, tables, links, and `<details>` according to the reader's task. A table should improve comparison or scanability.
- Inspect raw Markdown and rendered output when a parser or preview is available. Check links, fences, inline code, tables, HTML, and disclosure boundaries.
- Preserve machine-readable structure, placeholders, legal text, licenses, external metadata, official names, and faithful quotations.

Do not scan source syntax as prose. A JSON string can need editing while its surrounding JSON syntax must remain unchanged.

## Reports, issues, and handoffs

Base reports and reviews on the diff and checks that actually ran. State the change, relevant reason, observed result, and remaining uncertainty. Do not claim work was tested, pushed, deployed, released, or verified unless it happened. Review for repeated conclusions, generic summaries, and labels that add no information.

Do not equate a build, lint, schema check, or HTTP response with complete verification. Include useful evidence for audits, incidents, releases, and compatibility changes. Keep routine updates brief.

Read existing issue, pull request, and contribution templates before drafting. Follow required fields. Do not add standard headings or checklists by habit. Review generated PR descriptions before publishing and omit private or unrelated task context.

## Review workflow

1. Identify the audience, task, locale, source of truth, and required facts.
2. Review a focused section at a time for clarity, factual support, voice, repetition, and punctuation.
3. Check UI labels and messages against the action or state they describe. Check error text for a useful next step when possible.
4. Preserve technical literals, source material, legal text, structured data, translations, and placeholders.
5. Inspect the rendered result when markup, localization, or generated content could change what readers see.
6. Recheck the surrounding content after edits. Keep correct prose unchanged.

Do not install an unreviewed editorial skill or run a bulk rewriting tool just to satisfy this review. If a trusted Humanizer-like tool is already available, treat it as an optional editor. Review its output manually and retain project rules as the authority.
