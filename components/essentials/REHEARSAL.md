# Moby-Dick cover motion

The earlier stack used the Stageshow tilted-stack example. This version has one hinged cover. The spine stays attached as the book recenters. On narrow screens the right page shows the opening sentence. Reduced motion keeps the book closed until the reader opens it.

## What to check

Open the homepage at 390 and 1440 pixels. Watch the first turn, then reverse it halfway through. Check that the ribbon clears the button and the last line clears the page number. Use Tab and Enter to repeat the turn. With reduced motion enabled, both states should appear immediately.

## Local review

Chromium interaction checks covered 320, 390, 820 and 1440 pixels. I inspected six positions in the turn on phone and desktop. The mobile layout gate passed. The desktop gate flagged the title page as a loose list and the chapter as an unevenly padded card. The title, engraving and author have intentional space between them. The chapter leaves room for its page number. I kept those margins after checking the rendered pages.

Both automated recordings had sampling gaps. They cannot establish frame rate. The recording tool adds a verification attribute before hydration, which produces a warning during recording. No physical phone or Safari check was run.
