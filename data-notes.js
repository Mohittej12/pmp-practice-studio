/* ============================================================
   STUDY CONTENT: notes, plan, mindset, drills.
   Written as original study material aligned to the PMP Examination
   Content Outline (2026). Exam facts come from the outline PDF.
   ============================================================ */

const NOTES = [
{id:"exam",title:"1. The exam at a glance",summary:"Length, scoring, question types, approach mix",body:`
<p>Facts below come from the 2026 PMP Examination Content Outline.</p>
<table class="t">
<tr><th>Item</th><th>What the outline says</th></tr>
<tr><td>Total questions</td><td>180, of which <b>170 are scored</b> and 10 are unscored pretest items that look the same as scored ones.</td></tr>
<tr><td>Time</td><td><b>240 minutes</b> for the centre-based exam, with two 10-minute breaks. You cannot return to a section after leaving it.</td></tr>
<tr><td>Question types</td><td>Single and multiple response, drag-and-drop, matching, pull-down lists, case or scenario sets, and graphic-based questions. Some types are computer-based only.</td></tr>
<tr><td>Approach mix</td><td>About <b>40% predictive</b> items. The remaining 60% are adaptive/agile and hybrid. Approaches are spread across all three domains rather than kept in one.</td></tr>
<tr><td>Tutorial and survey</td><td>Optional, and not counted in the 240 minutes.</td></tr>
</table>
<p class="tip"><b>What this means for practice:</b> a 240-minute, 180-question sitting averages about 80 seconds a question. Do not spend five minutes on one scenario; flag it and return if your section allows.</p>`},

{id:"eligibility",title:"2. Eligibility and training rules",summary:"Experience months by education tier, 35 training hours, CAPM credit",body:`
<p>You need one education tier and the matching months of project leadership experience within the last 10 years.</p>
<table class="t">
<tr><th>Education</th><th>Required project experience</th></tr>
<tr><td>Secondary school completion (EQF 4 / ISCED 3–4)</td><td>60 months (5 years)</td></tr>
<tr><td>Associate or vocational programme (EQF 5 / ISCED 5)</td><td>48 months (4 years)</td></tr>
<tr><td>Bachelor's degree or higher (EQF 6 / ISCED 6)</td><td>36 months (3 years)</td></tr>
<tr><td>Bachelor's or postgraduate from a PMI GAC-accredited programme</td><td>24 months (2 years)</td></tr>
</table>
<ul>
<li><b>Experience must be leading or directing projects</b> in a professional setting. School projects, degree research, personal events and home improvement do not count. Routine operational or administrative work is not project leadership.</li>
<li><b>Overlapping months count once.</b> Two projects running Feb–Apr count those months only once, as the outline's example shows.</li>
<li><b>Training:</b> at least <b>35 contact hours</b> of project management training that matches the outline. Books and practice exams alone are not accepted.</li>
<li><b>CAPM holders</b> get the 35-hour requirement waived while the certification is active.</li>
<li><b>Credential level:</b> a non-degree award counts at bachelor level only if a competent authority maps it to EQF 6 or the national bachelor equivalent. Words like "advanced" or "professional" do not count on their own.</li>
<li>Applications can be audited, so keep proof of education level and training.</li>
</ul>`},

{id:"domains",title:"3. Domains, tasks and weights",summary:"People 33%, Process 41%, Business Environment 26%",body:`
<p>Each domain has tasks, and each task has enablers (examples of the work, not a complete list). The exam covers every task.</p>
<h4>Domain I · People · 33%</h4>
<ol class="compact">
<li>Develop a common vision</li><li>Manage conflicts</li><li>Lead the project team</li><li>Engage stakeholders</li><li>Align stakeholder expectations</li><li>Manage stakeholder expectations</li><li>Help ensure knowledge transfer</li><li>Plan and manage communication</li>
</ol>
<h4>Domain II · Process · 41%</h4>
<ol class="compact">
<li>Develop an integrated project management plan and plan delivery</li><li>Develop and manage project scope</li><li>Help ensure value-based delivery</li><li>Plan and manage resources</li><li>Plan and manage procurement</li><li>Plan and manage finance</li><li>Plan and optimize quality of products and deliverables</li><li>Plan and manage schedule</li><li>Evaluate project status</li><li>Manage project closure</li>
</ol>
<h4>Domain III · Business Environment · 26%</h4>
<ol class="compact">
<li>Define and establish project governance</li><li>Plan and manage project compliance</li><li>Manage and control changes</li><li>Remove impediments and manage issues</li><li>Plan and manage risk</li><li>Continuous improvement</li><li>Support organizational change</li><li>Evaluate external business environment changes</li>
</ol>
<p class="tip"><b>Reading the outline:</b> notice how often a task says "help ensure" or "assess". The exam tests whether you can judge the right next step, not whether you can recite a process.</p>`},

{id:"approaches",title:"4. Predictive, adaptive and hybrid",summary:"How the approach changes the answer",body:`
<table class="t">
<tr><th></th><th>Predictive</th><th>Adaptive / agile</th><th>Hybrid</th></tr>
<tr><td>Scope</td><td>Defined early, changed through change control</td><td>Emerges; backlog is refined continuously</td><td>Fixed where risk is high, flexible elsewhere</td></tr>
<tr><td>Delivery</td><td>Mostly one release at the end</td><td>Incremental, short iterations</td><td>Mixed by work stream</td></tr>
<tr><td>Control</td><td>Baselines, variance, formal reporting</td><td>Empirical: inspect and adapt</td><td>Both, linked by integration planning</td></tr>
<tr><td>Typical answer</td><td>Baseline, change control, forecast</td><td>Empower, prioritize by value, deliver small</td><td>Pick the approach per work stream</td></tr>
</table>
<p class="tip">When a scenario does not name an approach, choose the one that fits the uncertainty and the stakeholders' needs, and say so in your reasoning.</p>`},

{id:"evm",title:"5. Earned value, with a worked example",summary:"PV, EV, AC, CPI, SPI, EAC",body:`
<table class="t">
<tr><th>Measure</th><th>Meaning</th><th>Formula</th></tr>
<tr><td>PV</td><td>Planned value: budget for work scheduled</td><td>Given</td></tr>
<tr><td>EV</td><td>Earned value: budget for work actually done</td><td>Given</td></tr>
<tr><td>AC</td><td>Actual cost of work done</td><td>Given</td></tr>
<tr><td>CV</td><td>Cost variance</td><td>EV − AC</td></tr>
<tr><td>SV</td><td>Schedule variance</td><td>EV − PV</td></tr>
<tr><td>CPI</td><td>Cost performance index (below 1 = over budget)</td><td>EV ÷ AC</td></tr>
<tr><td>SPI</td><td>Schedule performance index (below 1 = behind)</td><td>EV ÷ PV</td></tr>
<tr><td>EAC</td><td>Estimate at completion, if current cost rate continues</td><td>BAC ÷ CPI</td></tr>
<tr><td>ETC</td><td>Estimate to complete</td><td>EAC − AC</td></tr>
<tr><td>VAC</td><td>Variance at completion</td><td>BAC − EAC</td></tr>
</table>
<p><b>Worked example:</b> BAC 100,000; PV 40,000; EV 35,000; AC 42,000.</p>
<ul>
<li>CV = 35,000 − 42,000 = <b>−7,000</b> (over budget)</li>
<li>SV = 35,000 − 40,000 = <b>−5,000</b> (behind schedule)</li>
<li>CPI = 35,000 ÷ 42,000 = <b>0.83</b></li>
<li>SPI = 35,000 ÷ 40,000 = <b>0.88</b></li>
<li>EAC = 100,000 ÷ 0.83 ≈ <b>120,000</b>, so VAC ≈ <b>−20,000</b></li>
</ul>
<p class="tip">Exam trap: the question often asks what to <i>do</i> with these numbers, not just what they are. Negative variance means investigate the cause and forecast, not automatically cut scope.</p>`},

{id:"schedule",title:"6. Critical path, float and compression",summary:"Longest path, float, crashing vs fast-tracking",body:`
<ul>
<li><b>Critical path</b> is the longest path through the network. Any delay on it delays the finish.</li>
<li><b>Total float</b> is how far an activity can slip without moving the finish date: late finish minus early finish.</li>
<li>If float on a near-critical path is being used up, that path can become critical. Watch it.</li>
<li><b>Crashing</b> adds resources to shorten the path. It usually adds cost.</li>
<li><b>Fast-tracking</b> overlaps activities that were planned in sequence. It usually adds risk and rework.</li>
<li>Estimates should use benchmarks and historical data, and be re-baselined through change control when the plan genuinely changes.</li>
</ul>`},

{id:"risk",title:"7. Risk responses",summary:"Threat and opportunity strategies",body:`
<table class="t">
<tr><th>Threats</th><th>Opportunities</th></tr>
<tr><td><b>Escalate</b>: hand it to a higher level when outside your authority</td><td><b>Escalate</b>: same idea, for opportunities beyond your authority</td></tr>
<tr><td><b>Avoid</b>: change the plan so the threat cannot happen</td><td><b>Exploit</b>: make the opportunity certain to happen</td></tr>
<tr><td><b>Transfer</b>: shift the impact to a third party, such as insurance or a contract term</td><td><b>Share</b>: bring in a partner better placed to capture it</td></tr>
<tr><td><b>Mitigate</b>: reduce probability or impact</td><td><b>Enhance</b>: increase probability or impact</td></tr>
<tr><td><b>Accept</b>: active (contingency plan) or passive (no action)</td><td><b>Accept</b>: take it if it comes, with or without a plan</td></tr>
</table>
<p>Once a risk occurs, it is an <b>issue</b>. Manage it through the issue process and collaborate on resolution.</p>`},

{id:"stakeholders",title:"8. Stakeholder engagement",summary:"Engagement levels and the power-interest grid",body:`
<p>Engagement levels, from least to most supportive: <b>Unaware, Resistant, Neutral, Supportive, Leading</b>. Plan the move from your current level to the one you need, and record both in the stakeholder register.</p>
<table class="t">
<tr><th>Power / interest</th><th>Approach</th></tr>
<tr><td>High power, high interest</td><td>Manage closely; involve in decisions</td></tr>
<tr><td>High power, low interest</td><td>Keep satisfied; brief at the right level</td></tr>
<tr><td>Low power, high interest</td><td>Keep informed; use them for feedback</td></tr>
<tr><td>Low power, low interest</td><td>Monitor; light-touch updates</td></tr>
</table>
<p class="tip">A stakeholder missing from the register is a signal to re-analyze, not to ignore. Several questions in the mocks turn on this.</p>`},

{id:"conflict",title:"9. Conflict resolution modes",summary:"Withdraw, smooth, compromise, force, collaborate",body:`
<table class="t">
<tr><th>Mode</th><th>When it fits</th></tr>
<tr><td>Withdraw / avoid</td><td>Trivial issue, or cooling-off needed. Not a permanent fix.</td></tr>
<tr><td>Smooth / accommodate</td><td>Keeping harmony when the issue matters less to you than to them</td></tr>
<tr><td>Compromise</td><td>Time pressure, or both sides can give something</td></tr>
<tr><td>Force / direct</td><td>Urgent safety or compliance decision, after the context is clear</td></tr>
<tr><td>Collaborate / problem-solve</td><td>Complex issues where the root cause is still open. Usually the strongest answer when time allows.</td></tr>
</table>
<p>The outline asks you to analyze the context first, then implement an agreed strategy. A resolution imposed without understanding the cause rarely lasts.</p>`},

{id:"procurement",title:"10. Contract types and who carries risk",summary:"Fixed price, cost-reimbursable, time and materials",body:`
<table class="t">
<tr><th>Contract</th><th>Main cost risk</th><th>Use when</th></tr>
<tr><td>Firm fixed price (FFP)</td><td>Seller</td><td>Requirements are clear and stable</td></tr>
<tr><td>Fixed price incentive fee (FPIF)</td><td>Shared, with incentive for performance</td><td>Clear scope and a cost-sharing incentive is useful</td></tr>
<tr><td>Cost-plus fixed fee (CPFF)</td><td>Buyer</td><td>Scope uncertain, buyer needs control over the work</td></tr>
<tr><td>Cost-plus incentive fee (CPIF)</td><td>Buyer, with shared incentive</td><td>Uncertain scope, performance targets matter</td></tr>
<tr><td>Time and materials (T&amp;M)</td><td>Buyer for effort; rates fixed</td><td>Effort is unknown, work may be short-term or changing</td></tr>
</table>
<p>Also plan: negotiation strategy (priorities, alternatives, acceptable trade-offs), vendor performance evaluation against every agreed objective, and the path for remedies in the contract.</p>`},

{id:"change",title:"11. Change control",summary:"The steps every approved change goes through",body:`
<ol>
<li>Submit the change request.</li>
<li>Assess impact on scope, schedule, cost, quality and risk.</li>
<li>Review and decide through the change control board or the agreed authority.</li>
<li>If approved, implement the change.</li>
<li>Update plans, baselines and documents so they match the change.</li>
<li>Communicate the status and outcome to the affected stakeholders.</li>
</ol>
<p class="tip">A common wrong answer is to start work first and document later. The exam expects the decision to come before the work.</p>`},

{id:"groups",title:"12. Five process groups (for orientation)",summary:"Initiating, planning, executing, monitoring and controlling, closing",body:`
<p>The PMI outline is task-based and does not follow these groups. They still help you locate a question in the project life cycle.</p>
<table class="t">
<tr><th>Group</th><th>Typical focus</th></tr>
<tr><td>Initiating</td><td>Authorize the project, identify stakeholders, agree the vision</td></tr>
<tr><td>Planning</td><td>Scope, schedule, cost, quality, resources, risks, communication, procurement</td></tr>
<tr><td>Executing</td><td>Deliver work, manage the team, engage stakeholders, manage procurement</td></tr>
<tr><td>Monitoring and controlling</td><td>Track performance, control change, manage risk and issues, report status</td></tr>
<tr><td>Closing</td><td>Obtain approval, transfer, capture lessons learned, release resources</td></tr>
</table>`},

{id:"method",title:"13. How to answer scenario questions",summary:"A repeatable method that works across domains",body:`
<ol>
<li><b>Name the situation and stage.</b> Is this planning, executing, or closing? Predictive or adaptive? Who is involved?</li>
<li><b>Find the root cause.</b> The best answer usually addresses why the problem happened, not only the symptom.</li>
<li><b>Ask what the project manager controls.</b> Options that require someone else to act first are often weaker than a next step you can take now.</li>
<li><b>Check for process and people together.</b> Good answers respect governance and stakeholders. Options that skip either, or act alone on a big decision, are usually wrong.</li>
<li><b>Choose the next step, not the final outcome.</b> The question usually asks what to do <i>first</i> or <i>next</i>.</li>
<li><b>Do not judge by wording.</b> Pick the answer that a responsible, proactive leader would take, and check it against the process.</li>
</ol>`}
];

const MINDSET = [
{t:"It is a judgment test, not a memory test",x:"Most questions describe a realistic situation with some facts missing. The right answer is the best next step given what you know. Ask what a responsible, proactive leader would do now, then check the choice against the process."},
{t:"People and process both matter",x:"Many scenarios ask you to balance them. Answers that ignore either the team or governance are often weak, and so are answers that wait indefinitely."},
{t:"Match the approach to the context",x:"In adaptive contexts, favour empowerment, incremental value and inspection. In predictive contexts, favour baselines, formal control and forecasting. In hybrid contexts, decide per work stream."},
{t:"Watch for unilateral moves",x:"Options where one person makes a major decision alone, without analysis or the right stakeholders, rarely fit the outline's focus on facilitation and collaboration."},
{t:"Use mocks as a diagnostic",x:"A mock shows where you are weak, not what you will score on the day. Review every question, right or wrong, and name the principle behind the answer."},
{t:"Keep a principle journal",x:"After each missed question, write one line: the principle, the domain and the task. Re-read the journal before each practice session. Patterns show up quickly."}
];

const PLAN = [
{w:"Week 1",goal:"Diagnose",tasks:["Sit one 20-question mock in timed mode without studying first.","Log each miss with its domain and task, not just the score.","Write one sentence on the principle behind every correct answer you were unsure about."]},
{w:"Week 2",goal:"Fill the gaps",tasks:["Read the notes for your weakest domain, and the mindset page.","Run two mocks in practice mode, reading every explanation.","Add to the principle journal after each session."]},
{w:"Week 3",goal:"Practise new formats",tasks:["Complete all five drills on the Drills page, including the ordering ones.","Retry any mock item you missed, explaining the answer aloud before you check it.","Re-check your EVM and contract-type notes with fresh examples."]},
{w:"Week 4",goal:"Simulate the exam",tasks:["Take Mock 9 in timed mode in one sitting, with no breaks.","Take one more mock from a domain you still find hard, timed.","Compare domain results with Week 1 on the Progress page and decide where to focus next."]}
];

const DAILY = ["10 min: review yesterday's misses and the principle journal","30 min: read one note section, then explain it from memory","30 min: one practice set (timed or practice mode)","10 min: log results and update the journal"];

const DRILLS = [
{id:"d1",type:"match",title:"EVM terms",desc:"Match each measure to its meaning.",pairs:[
["Planned Value (PV)","Budgeted cost of work scheduled to date"],
["Earned Value (EV)","Budgeted cost of work actually completed to date"],
["Actual Cost (AC)","Realized cost of work completed to date"],
["Cost Performance Index (CPI)","EV divided by AC"]]},
{id:"d2",type:"match",title:"Threat responses",desc:"Match each threat response to what it does.",pairs:[
["Avoid","Change the plan so the threat can no longer happen"],
["Transfer","Shift the impact to a third party, such as insurance"],
["Mitigate","Reduce the probability or the impact of the threat"],
["Accept","Acknowledge the threat and take no proactive action, or hold a contingency"]]},
{id:"d3",type:"match",title:"Contract types",desc:"Match each contract to the party that carries most cost risk.",pairs:[
["Firm fixed price","The seller carries most of the cost risk"],
["Cost-plus fixed fee","The buyer carries most of the cost risk"],
["Time and materials","The buyer pays for effort at fixed rates, so the total is open"],
["Fixed price incentive fee","Cost risk is shared, with a reward for performance"]]},
{id:"d4",type:"match",title:"Engagement levels",desc:"Match each engagement level to its description.",pairs:[
["Unaware","Does not know the project exists or how it affects them"],
["Resistant","Knows about the project and actively opposes it"],
["Neutral","Aware of the project but neither supports nor opposes it"],
["Leading","Actively promotes the project and helps others engage"]]},
{id:"d5",type:"order",title:"Change control sequence",desc:"Set the correct order for an approved change, from request to communication.",steps:[
"Submit the change request",
"Assess impact on scope, schedule, cost and risk",
"Review and decide through the change authority",
"Implement the approved change",
"Update plans, baselines and documents",
"Communicate the outcome to affected stakeholders"]},
{id:"d6",type:"order",title:"Project life-cycle order",desc:"Put the five process groups in their usual order.",steps:[
"Initiating",
"Planning",
"Executing",
"Monitoring and controlling",
"Closing"]}
];
