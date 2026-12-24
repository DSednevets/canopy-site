---
title: Changing Jira from Canopy
description: "Drag rows to change parents, edit fields inline, create work items and copy formula values into Jira fields, all from a Canopy tree."
---

Canopy changes Jira only when **Settings › Jira changes** is on for the structure. The setting covers dragging, editing in place, creating work items and copying values. It is off by default. The *Tree from links* template offers it switched on; untick it before you create the structure if you don't want it.

You also need *Edit rows* access to the structure and permission in Jira to make the change.

## Drag and drop

- Drag a work item onto another to change its parent.
- Drag it onto another group to change that field — for example, move it from *To do* to *In progress*.
- In a [tree from links](../deep-trees/), dragging moves the link.

## Edit in place

Click a cell of the selected row (or press **F2**) to edit the summary or a text or number field. **Enter** saves, **Esc** cancels.

## Copy values to Jira

**⋯ › Copy values to Jira** writes a column's values (for example, a formula) into a Jira field for the work items you can see. It overwrites the field; you can **revert** it within 7 days, even if *Jira changes* has been turned off since. Only the person who made the copy can revert it. After 7 days Canopy deletes the saved values.

## Who makes the change

Every change is made as you, with your Jira permissions, and checked against Jira's rules. It appears under your name in the work item's history in Jira.
