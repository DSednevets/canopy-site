---
title: Formula reference
description: Variables, operators, aggregations and all 69 functions of the Canopy formula language.
---

A formula column computes a value for every row. A formula error never breaks the tree: the cell shows ⚠ and the message.

Show the result as a number, percent (with a progress bar), duration, date or text.

## Variables

- Jira fields by name, in lower case with underscores: `story_points`, `due_date`, `remaining_estimate`.
- `status`, `status_category`, `issuetype`, `priority`, `depth`, `children`, `created`.
- `tis_<status>` — time spent in a status, for example `tis_in_progress`.

Dates are points in time, durations are lengths of time. Use `DAYS`, `HOURS` and `MINUTES` to turn a duration into a number.

## Operators

| Kind | Operators |
|---|---|
| Arithmetic | `+ - * /` |
| Comparison | `= != < > <= >=` |
| Logic | `&& \|\| !` |

## Conditions and local names

- `IF(condition, then, else)`
- `CASE(value, match1, result1, …, default)`
- `WITH name = value: expression` — a local name you can reuse in the expression.

## Totals over the items underneath

`SUM{…}`, `COUNT{…}`, `AVG{…}`, `MIN{…}`, `MAX{…}` and `JOIN{…}` compute the expression in braces for the item and everything under it. Modifiers narrow the range:

| Modifier | Effect |
|---|---|
| `#fromDepth=1` | Skip the item itself; start from its children. |
| `#toDepth=2` | Stop two levels below the item. |
| `#distinct` | Count each value once. |

## Examples

```
SUM#fromDepth=1{IF(status_category = "done", 1, 0)} / COUNT#fromDepth=1{status_category}   // progress
IF(DEFINED(due_date) && status_category != "done" && TODAY() > due_date, DAYS_BETWEEN(due_date, TODAY()), 0)   // days overdue
```

## Functions

An empty value is written `undefined` below. Most functions return `undefined` when their main argument is empty.

### Numbers

| Function | Returns |
|---|---|
| `ABS(x)` | Absolute value. |
| `CEILING(x)` | Rounded up to a whole number. |
| `EXP(x)` | e to the power x. |
| `FLOOR(x)` | Rounded down to a whole number. |
| `LN(x)` | Natural logarithm. |
| `MOD(x, y)` | Remainder of x divided by y, always with the sign of y; `undefined` when y is 0. |
| `POW(x, y)` | x to the power y. |
| `ROUND(x, digits)` | x rounded to `digits` decimal places (0 if omitted). |
| `SIGN(x)` | −1, 0 or 1. |
| `SQRT(x)` | Square root. |
| `TRUNC(x)` | x with the fractional part removed. |
| `BETWEEN(x, low, high)` | True when low ≤ x ≤ high. |

### Aggregates over values

These take any number of values or arrays and ignore empty values.

| Function | Returns |
|---|---|
| `SUM(…)` | Sum. |
| `AVG(…)` | Average. |
| `MEDIAN(…)` | Median. |
| `MIN(…)`, `MAX(…)` | Smallest, largest. |
| `COUNT(…)` | Number of non-empty values. |

### Logic and empty values

| Function | Returns |
|---|---|
| `NOT(x)` | The opposite of x. |
| `DEFINED(x)` | True when x has a value. |
| `UNDEFINED(x)` | True when x is empty. |
| `DEFAULT(x, fallback)` | x, or `fallback` when x is empty. |
| `COALESCE(…)` | The first value that is neither empty nor an empty text. |
| `ISNUMBER(x)`, `ISTEXT(x)` | True when x is a number, a text. |

### Text

Positions in text count from 0.

| Function | Returns |
|---|---|
| `CONCAT(…)` | All values joined into one text. |
| `LEN(text)` | Number of characters. |
| `UPPER(text)`, `LOWER(text)` | Text in upper case, lower case. |
| `TRIM(text)` | Text without leading and trailing spaces. |
| `LEFT(text, n)`, `RIGHT(text, n)` | The first, last n characters. |
| `SUBSTRING(text, start, end)` | Characters from `start` up to (not including) `end`; to the end if `end` is omitted. |
| `REPLACE(text, find, with)` | Text with every `find` replaced by `with`. |
| `SEARCH(find, text)` | Position of `find` in text, ignoring case; `undefined` if not found. |
| `STARTS_WITH(text, prefix)`, `ENDS_WITH(text, suffix)` | True when text starts, ends with the given text. |
| `SPLIT(text, separator)` | An array of the trimmed, non-empty parts; the separator is a comma if omitted. |
| `REPEAT(text, n)` | Text repeated n times (at most 1000). |
| `TEXT(x)` | x as text. |
| `NUMBER(x)` | x as a number, or `undefined` if it is not one. |

### Arrays

| Function | Returns |
|---|---|
| `ARRAY(…)` | An array of the values. |
| `SIZE(x)` | Number of elements; 1 for a single value, 0 for an empty one. |
| `JOIN(array, separator)` | Non-empty elements joined into text; separator `", "` if omitted. |
| `CONTAINS(array, value)` | True when an element equals the value, ignoring case. |
| `FIRST(…)`, `LAST(…)` | The first, last element. |
| `UNIQUE(…)` | Elements with duplicates removed. |
| `SORT(…)` | Elements in ascending order. |

### Dates and durations

Dates use UTC.

| Function | Returns |
|---|---|
| `NOW()` | The current date and time. |
| `TODAY()` | Today's date, at midnight. |
| `DATE(year, month, day)` | A date. |
| `YEAR(d)`, `MONTH(d)`, `DAY(d)` | Parts of a date; months count from 1. |
| `HOUR(d)` | Hour of the day, 0–23. |
| `WEEKDAY(d)` | Day of the week, Monday = 1 to Sunday = 7. |
| `WEEKNUM(d)` | ISO week number. |
| `START_OF_MONTH(d)`, `END_OF_MONTH(d)` | First, last day of the date's month. |
| `ADD_DAYS(d, n)` | The date n days later (earlier if n is negative). |
| `DAYS_BETWEEN(from, to)` | Whole days from `from` to `to`. |
| `FORMAT_DATE(d)` | The date as text, `YYYY-MM-DD`. |
| `DURATION(days, hours, minutes)` | A duration; hours and minutes are optional. |
| `DAYS(dur)`, `HOURS(dur)`, `MINUTES(dur)` | A duration as a number of days, hours, minutes. |
