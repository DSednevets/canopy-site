---
title: Deeper trees — epics inside epics
description: "Build trees deeper than Jira Standard's epic level, such as initiatives above epics, by using issue links as levels."
---

Jira Standard allows only one level above stories (the epic). For deeper trees — programmes, research branches, epics inside epics — use a link type as the parent relation, for example a custom type *Hierarchy* with *is parent of* / *is child of*. A Jira admin creates it under **Settings › Work items › Issue linking**.

## Build the tree

Start from the **Tree from links** template: pick the link type and which side means "parent". Canopy places the top epics (those with no parent link), follows the links up to 10 levels down, and shows stories and sub-tasks under each epic.

## Move items between parents

Dragging a row that came from a link moves the link in Jira: the new parent gets a link of the same type and direction, then the old link is removed. **Undo** puts it back.

This needs **Jira changes** turned on in the structure's settings — see [Changing Jira from Canopy](../changing-jira/).
