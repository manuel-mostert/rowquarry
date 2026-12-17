# RowQuarry — CSV and Excel to Markdown

[**Convert a table →**](https://manuel-mostert.github.io/rowquarry/table-to-markdown.html) · [ScrollGrid demo](https://manuel-mostert.github.io/rowquarry/) · [Privacy](https://manuel-mostert.github.io/rowquarry/privacy.html)

Turn copied spreadsheet cells into a GitHub table without uploading a workbook. The converter is free, runs in the browser, and needs no account or extension.

![Example spreadsheet range and Markdown result in the RowQuarry converter](converter.png)

## Paste a spreadsheet into a GitHub issue

1. Copy a rectangular range from Excel or Google Sheets, including a header and at least two columns.
2. Paste into the [converter](https://manuel-mostert.github.io/rowquarry/table-to-markdown.html). Choose **GitHub Markdown**, then **Copy Markdown**.
3. Leave a blank line before the table. Check the issue preview for private data, links and mentions before posting.

Try **Try example** instead of using real data. The example produces:

| Product | Plan | Seats |
| --- | --- | --- |
| Northwind | Monthly | 3 |
| Cedar, Inc. | Annual | 12 |
| Studio 08 | Trial | 2 |

## Convert semicolon CSV to comma CSV

Select **CSV (semicolon)** as input, paste the text below and choose **CSV** as output. The comma in the price stays inside one quoted field.

~~~csv
Code;Price
00421;12,50
~~~

For comma-separated source text, select **CSV (comma)**. For spreadsheet cells or TSV, use **Excel / Sheets**. Check the column count. The limit is 500,000 characters and 50,000 cells. Import identifiers as text to keep leading zeros. Only open trusted files in spreadsheet apps. The converter rejects common formula prefixes but cannot catch every formula.

## Why did copying a web table miss rows?

Some dashboards reuse the same few rows as you scroll. A clipboard converter can only work with what was copied. The [ScrollGrid sample](https://manuel-mostert.github.io/rowquarry/#scrollgrid) demonstrates capturing 16 rows from a four-row view.

[Install ScrollGrid Exporter from the Chrome Web Store](https://chromewebstore.google.com/detail/scrollgrid-exporter/fkahnmmcpfobmdkemcijnpmlfggbofek) to export visible rows for free. Auto-scroll and multi-page capture require an existing Pro key. New sales are paused.

**Version 1.0 can include hidden text and password fields in local exports.** Avoid sensitive tables. Review files before sharing.

[Request a format or get export help](https://manuel-mostert.github.io/rowquarry/#access). Describe the table type without sharing actual data, links or keys.

The converter is separate from ScrollGrid. This repository contains the static site, not the Chrome extension.
