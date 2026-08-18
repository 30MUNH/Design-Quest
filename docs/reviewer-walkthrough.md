# Reviewer Walkthrough

This guided walkthrough provides a structured, 5–7 minute path to experience and evaluate the core design thinking simulation mechanics, contextual coaching, evidence traceability, and deterministic iteration in DesignQuest.

## Guided Review Path (5–7 Minutes)

Follow these 28 sequential steps to verify all features and state transitions across the application.

1. **Open Landing Page**
   - Navigate to `/`
   - **Expected Visible Result:** See the headline _"Learn design thinking by making decisions that leave evidence"_ along with the value proposition and stage highlights.

2. **Start Challenge**
   - Click **"Start challenge"**
   - **Expected Visible Result:** Arrive at `/challenge` and see the campus study-space challenge brief, background context, and 3 research participants (Maya Chen, Jordan Ellis, Samira Okafor).

3. **Enter Workspace**
   - Click **"Enter workspace"**
   - **Expected Visible Result:** Arrive at the Empathize stage (`/workspace/empathize`) with the sidebar progress indicator showing **0% progress**.

4. **Ask a Leading Question**
   - Under Maya Chen's tab, click **"Ask"** next to _"Would a live map fix the problem for you?"_ (a leading/solution question).
   - **Expected Visible Result:** See Maya's response and observe a Design Coach warning alert: _"That question invited agreement"_.

5. **Save as Assumption**
   - Click **"Save as Assumption"** on the generated response.
   - **Expected Visible Result:** An evidence card appears in the saved evidence list marked with a **"contradicted"** status badge due to leading question bias.

6. **Interview Jordan Ellis**
   - Switch to the **Jordan Ellis** tab.
   - Click **"Ask"** next to _"Tell me about the last time..."_ (an open-ended question).
   - Click **"Save as Fact"**.
   - **Expected Visible Result:** Evidence card saved under Facts with a clean, verified status.

7. **Interview Samira Okafor**
   - Switch to the **Samira Okafor** tab.
   - Click **"Ask"** next to _"What made you decide..."_ (a follow-up probing question).
   - Click **"Save as Fact"**.
   - **Expected Visible Result:** Evidence card saved under Facts.

8. **Review Interview Transcript**
   - Click **"Open transcript"** in the top action bar.
   - **Expected Visible Result:** Full interview conversation record appears in a modal dialog. Press **Escape** to close the dialog.

9. **Inspect Evidence Chain Traceability**
   - Click **"Evidence Chain"** in the sidebar.
   - **Expected Visible Result:** Traceability view opens showing Observation entries with assigned risk status badges. Press **Escape** to close.

10. **Navigate to Define Stage**
    - Click **"Define"** in the sidebar navigation (or the stage progression banner).
    - **Expected Visible Result:** Arrive at the Define stage (`/workspace/define`) with evidence clustering and synthesis tools.

11. **Synthesize Evidence into Insight**
    - In the _"Link evidence"_ section, check **2 evidence checkboxes**.
    - Click **"Create insight from selected evidence"**.
    - **Expected Visible Result:** A new structured insight card is generated and linked to the selected observations.

12. **Build Point of View (POV) Statement**
    - Fill in the POV builder fields:
      - **User:** `Students planning solo or group study`
      - **Needs:** `a way to judge fit before walking`
      - **Because:** `availability, access, and noise are hard to trust remotely`
    - **Expected Visible Result:** POV statement compiles dynamically in the preview panel.

13. **Build How Might We (HMW) Question**
    - Fill in the HMW builder fields:
      - **Action / Goal:** `support students in comparing study-space fit`
      - **Outcome:** `they choose confidently before spending effort walking`
    - **Expected Visible Result:** Complete HMW question compiles.

14. **Check Framing Feedback**
    - Review the Design Coach framing feedback panel.
    - **Expected Visible Result:** Notice framing warning: _"Contradictory evidence is present"_ — this correctly reflects that the earlier leading-question evidence was linked.

15. **Navigate to Ideate Stage**
    - Click **"Ideate"** in the sidebar navigation.
    - **Expected Visible Result:** Arrive at the Ideate stage (`/workspace/ideate`) and see 5 seeded idea cards displaying feasibility, impact, and evidence-fit scores.

16. **Combine Ideas**
    - Click **"Combine ideas"**.
    - **Expected Visible Result:** A new hybrid/combined idea card is generated and added to the idea repository.

17. **Select Idea to Prototype**
    - Click **"Select to prototype"** on any idea card (e.g., Fit-first study finder).
    - **Expected Visible Result:** The selected card's border highlights with an active selection ring and badge.

18. **Navigate to Prototype Stage**
    - Click **"Prototype"** in the sidebar navigation.
    - **Expected Visible Result:** Arrive at `/workspace/prototype` showing the selected idea label and 3 interactive phone mockup screens (Discovery, Details, Verification).

19. **Review Prototype Quality Warnings**
    - Observe the real-time prototype defect alerts.
    - **Expected Visible Result:** Note prototype warnings: _"Accessibility-related information is missing"_ and _"Group-study users cannot filter by group size"_.

20. **Navigate to Test Stage**
    - Click **"Test"** in the sidebar navigation.
    - **Expected Visible Result:** Arrive at the Test stage (`/workspace/test`) ready for simulated usability execution.

21. **Execute Round 1 Simulated Usability Test**
    - Click **"Run simulated test"**.
    - **Expected Visible Result:** Usability simulation runs deterministically; **Round 1 fails** due to unaddressed prototype issues like _"Accessibility-related information is missing"_.

22. **Classify Usability Finding**
    - Locate a test observation finding.
    - Change the finding classification dropdown to **"Participant said"**.
    - **Expected Visible Result:** Finding status changes immediately to **"recorded"**.

23. **Verify Evidence Chain Updates**
    - Click **"Evidence Chain"** in the sidebar.
    - **Expected Visible Result:** Modal shows new _"Test finding"_ and _"invalidated"_ status entries connected to the prototype layer. Press **Escape** to close.

24. **Apply Targeted Iteration**
    - Click **"Apply iteration"**.
    - **Expected Visible Result:** Iteration adds **Group-size selector**, **Accessibility info**, and **Empty state** components to the prototype configuration, and flags dependent insights for review.

25. **Execute Round 2 Simulated Usability Test**
    - Click **"Run simulated test"** again.
    - **Expected Visible Result:** **Round 2 completes successfully in 4 minutes** with high task-completion rates and zero blocking usability defects.

26. **Open Final Learning Report**
    - Click **"Open learning report"** (or navigate to `/report`).
    - **Expected Visible Result:** Arrive at `/report` displaying the overall session score with detailed breakdowns across all 5 categories (Empathy Rigor, Problem Framing, Ideation Breadth, Prototype Fidelity, Iteration Responsiveness).

27. **Verify Test Comparison**
    - Scroll to the test comparison section in the report.
    - **Expected Visible Result:** _"First test versus latest test"_ clearly contrasts the initial **"failed"** run against the iterated **"completed"** run.

28. **Review Documentation**
    - Click **"Reviewer docs"** (or navigate to `/docs`).
    - **Expected Visible Result:** Comprehensive documentation page renders with architecture details, simulation models, and design decisions.

---

**Total Walkthrough Time:** ~5–7 minutes.
