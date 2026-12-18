# RowQuarry — Domain enrichment and table exports

[**Explore 12 fictional domains →**](https://manuel-mostert.github.io/rowquarry/#sample-run) · [Open Enrich on Apify](https://apify.com/rowquarry/b2b-domain-enricher)

![Enrich turns website domains into company data, including technology and recruiting platforms](enrich.png)

[**Convert a table →**](https://manuel-mostert.github.io/rowquarry/table-to-markdown.html) · [B2B enrichment guide (n8n / Clay / Apify)](https://manuel-mostert.github.io/rowquarry/b2b-domain-enrichment-n8n-apify.html) · [AG Grid / MUI DataGrid export guide](https://manuel-mostert.github.io/rowquarry/ag-grid-export-excel.html) · [Privacy](https://manuel-mostert.github.io/rowquarry/privacy.html)

Turn copied spreadsheet cells into a GitHub table without uploading a workbook. The converter is free, runs in the browser, and needs no account or extension.

![Example spreadsheet range and Markdown result in the RowQuarry converter](converter.png)

## Explore two sample exports

Both samples use fictional data. [Explore the examples and ask about your use case](https://manuel-mostert.github.io/rowquarry/#tools) without sharing real data.

[RowQuarry Enrich on Apify](https://apify.com/rowquarry/b2b-domain-enricher) checks company websites for technology, hiring signals and contact details. Apify charges $0.005 per unique normalized hostname per run with at least two qualifying categories. Platform usage is included. The eight qualifying domains in the free sample would cost $0.04 in a live run. The Jira tool is in preview.

- [Domain enrichment CSV](https://manuel-mostert.github.io/rowquarry/enrich-example.csv) shows selected fields from 12 local test sites with anonymized domains. Eight results contained at least two signal categories. A blank job count means no count was observed. It does not establish that the company has no openings.
- [Jira issue history report](https://manuel-mostert.github.io/rowquarry/audit-example.html) shows three changes to DEMO-42. The evidence check ran against temporary local storage. This file cannot be verified against a separate Jira installation.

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

## Keep selected columns in CSV or Markdown

Enable **Choose columns to include**. Check **Product** and **Seats** in the sample. The result leaves out **Plan**. Review the result and copy it again after changing the selection. Earlier copies and downloads remain unchanged. Editing the input resets the checkboxes. Selection supports up to 256 columns.

## Convert semicolon CSV to comma CSV

Select **CSV (semicolon)** as input, paste the text below and choose **CSV** as output. The comma in the price stays inside one quoted field.

~~~csv
Code;Price
00421;12,50
~~~

For comma-separated source text, select **CSV (comma)**. For spreadsheet cells or TSV, use **Excel / Sheets**. Check the column count. The limit is 500,000 characters and 50,000 cells. Import identifiers as text to keep leading zeros. Only open trusted files in spreadsheet apps. The converter rejects common formula prefixes but cannot catch every formula.

## Why did copying a web table miss rows?

Some dashboards reuse the same few rows as you scroll. A clipboard converter can only work with what was copied. The [ScrollGrid sample](https://manuel-mostert.github.io/rowquarry/#scrollgrid) demonstrates capturing 16 rows from a four-row view.

**ScrollGrid 1.0.0 can include hidden text and passwords in local exports.** [Check your installed version](https://manuel-mostert.github.io/rowquarry/#version) and disable older versions until Chrome updates to 1.1.2 or newer. Review existing files before sharing. The converter works independently of the extension.

Check the [Chrome Web Store listing](https://chromewebstore.google.com/detail/scrollgrid-exporter/fkahnmmcpfobmdkemcijnpmlfggbofek) for version availability. Auto-scroll and multi-page capture require an existing Pro key. New sales are paused.

Would you consider €4 per month, €29 once or stick with the free tools? [Share pricing feedback](https://manuel-mostert.github.io/rowquarry/#interest) by email. This is a research question. No orders or payments are taken.

[Request a format or get export help](https://manuel-mostert.github.io/rowquarry/#access). Describe the table type without sharing actual data, links or keys.

The converter is separate from ScrollGrid. This repository contains the static site, not the Chrome extension.
