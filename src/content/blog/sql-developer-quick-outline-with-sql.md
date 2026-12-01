---
title: "SQL Developer: Quick Outline with SQL statements"
pubDate: 2016-11-30
author: "Tobias Arnhold"
description: "Most of you probably know the \"Quick Outline\" function you have inside the SQL Developer. It helps you to easily jump between different functions/procedures…"
tags: ["apex", "sql", "sql developer"]
source: "https://apex-at-work.blogspot.com/2016/11/sql-developer-quick-outline-with-sql.html"
lang: "en"
---

Most of you probably know the "Quick Outline" function you have inside the SQL Developer.  
It helps you to easily jump between different functions/procedures inside a package.

![SQL Developer context menu with Quick Outline for a package body](/blog/sql-developer-quick-outline-with-sql/bild-1.webp)

My colleague Holger told me about a bug in SQL Developer 3.x where you could use the "Outline" view with normal SQL files, too. Unfortunately in version 4 it didn't work anymore. So he stayed with version 3 for a long while. Otherwise he would had to scroll again instead of a short jump towards a specific SQL select.

![Long SQL worksheet with several statements](/blog/sql-developer-quick-outline-with-sql/bild-2.webp)

A few days ago he asked me again if I knew a way how to easily jump between SQL statements inside a SQL file.   
So I thought I talk to a SQL developer specialist "<a href="https://twitter.com/oraesque" rel="noopener noreferrer" target="_blank">Sabine Heimsath</a>". She knows all about those little tricks I have no clue about. But Sabine didn't know how to do it either.

My last chance was to ask on Twitter about a proper solution.

<blockquote><p lang="en" dir="ltr">Do you know about a functionality similar to &quot;Quick Outline&quot; just for a file with SQL statements to jump in between them? <a href="https://twitter.com/OracleSQLDev?ref_src=twsrc%5Etfw" rel="noopener noreferrer" target="_blank">@OracleSQLDev</a></p>&mdash; Tobias Arnhold 🌍🌈 (@tobias_arnhold) <a href="https://twitter.com/tobias_arnhold/status/801797326159380484?ref_src=twsrc%5Etfw" rel="noopener noreferrer" target="_blank">November 24, 2016</a></blockquote>

Even on Twitter nobody answered me. I guess they just started to implement such a feature. :)

Anyway yesterday Holger told me that he found a way to get it to run on SQL Developer 4.1.
Reason enough for me to share the awesome idea.

```sql
create or replace package body "" as 
/* ************************************************************************************************************************************************ */
function "SQL example 1";
/
-- SQL Statement

/* ************************************************************************************************************************************************ */
function "SQL example 2 - no character capping";
/
-- SQL Statement

/* ************************************************************************************************************************************************ */
function SQL_example_3_without_double_quote;
/
-- SQL Statement

end;
```

![Outline view listing the SQL statements wrapped as functions](/blog/sql-developer-quick-outline-with-sql/bild-3.webp)

Finally a little GIF movie showing you the usage in action:

![Animation: jumping between SQL statements using the Outline view](/blog/sql-developer-quick-outline-with-sql/bild-4.webp)
