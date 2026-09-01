---
description: Ensure all agent responses are right-aligned (RTL).
trigger: always_on
---
When responding in Hebrew, ALWAYS wrap your entire response in an HTML div tag with `dir="rtl"` and `style="text-align: right;"` to ensure proper right-to-left alignment.
For example:
<div dir="rtl" style="text-align: right;">
[Your content here]
</div>
