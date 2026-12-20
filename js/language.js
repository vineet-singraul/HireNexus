/* Hinglish / English page language toggle */
(function () {
  var button = document.getElementById("lang");
  var english = false;
  var groups = [
    [".hero h1", ["Find jobs. Send emails. Get interviews."]],
    [".eyebrow", ["YOUR AI-POWERED JOB SEARCH PARTNER"]],
    [".hero-copy > p", ["Job Apply AI finds hiring leads that match your resume. JobMail AI writes a personal email for every company. Setup takes just 5 minutes."]],
    [".chips .chip", ["Laptop / PC", "Google Chrome", "Free during launch"]],
    ["main > h2", [
      "How it works", "Step 1: Download the extensions", "Step 2: Install in Chrome",
      "Choose the right folder after extracting", "Step 3: Sign in for the first time",
      "Having trouble?", "Important tips", "Frequently asked questions"
    ]],
    ["main > .sub", [
      "Three simple steps—then let AI handle the busywork.",
      "Download the ZIP for each of the four extensions separately.",
      "Click a step to check it off. Repeat these steps for all four extensions.",
      "In Load unpacked, choose the folder that directly contains <code>manifest.json</code> (highlighted below).",
      "Click your error to see how to fix it."
    ]],
    [".grid .card h3", [
      "1. Add your resume", "2. Find hiring leads", "3. Send emails",
      "Job Apply AI", "JobMail AI", "LinkedIn Follow Assistant", "Indeed Smart Answer Assistant",
      "1. Job Apply AI", "2. JobMail AI", "3. Indeed Assistant"
    ]],
    [".grid .card p", [
      "Sign in to Job Apply AI with Google and upload your resume (PDF). It uses your experience to find jobs that fit you.",
      "Get a list of hiring contacts from LinkedIn and Naukri, including their email, phone number, and company.",
      "JobMail AI writes a personal email for each company and sends it from your own Gmail.",
      "Finds hiring leads (email, phone, and company) on LinkedIn and Naukri based on your resume. New: the <b>Auto Apply</b> tab fills LinkedIn Easy Apply and job forms for you.",
      "Creates a personal email for each company from your lead list and sends it using your Gmail.",
      "Helps find LinkedIn company pages and open the My Network Grow page.",
      "Applies to \"Apply with Indeed\" jobs on Indeed for you. It fills the form, asks you new questions once and remembers the answers, and submits on its own.",
      "Open the extension, select <b>Sign in with Google</b>, then upload your resume (PDF).",
      "Stay logged in to Job Apply AI. Then open JobMail and select <b>Continue with Google</b>, choosing the same account you use in Job Apply AI. If Google does not work, use the <b>email code</b> option: enter the same email and the 6-digit code we email you.",
      "Click the icon to open the side panel. Enter the same email as Job Apply AI, select <b>Send code</b>, then enter the 6-digit code and select <b>Log in</b>. Add your resume in the Profile tab, then press <b>Start</b> on an Indeed job search page. If <i>I'm not a robot</i> appears, tick it yourself."
    ]],
    [".grid .card .badge", ["Download this first", "Download this second", "Download this third", "Download this fourth"]],
    [".grid .card .meta", ["Job-Apply-AI.zip · 1.5 MB · v0.4.6", "JobMail-AI.zip · 69 KB · v1.2.0", "LinkedIn-Follow-Assistant.zip · 14 KB · v1.2.0", "Indeed-Smart-Answer-Assistant.zip · 518 KB · v1.7.0"]],
    [".grid .card .btn", ["Download Job Apply AI", "Download JobMail AI", "Download LinkedIn Follow Assistant", "Download Indeed Assistant"]],
    [".note", [
      "<b>Opened this page on your phone?</b> The file will download to your phone, but the extension only works in Chrome on a laptop or PC. Send the link to your computer, or open this page there to download.",
      "<b>Tip:</b> Extract All may create a folder inside another folder. If so, choose the inner folder where <code>manifest.json</code> is directly visible."
    ]],
    [".step h3", [
      "Extract the ZIP file", "Open the Chrome extensions page", "Turn on Developer mode",
      "Load Job Apply AI", "Load JobMail AI too", "Load LinkedIn Follow Assistant too", "Load Indeed Assistant too", "Pin all the extensions"
    ]],
    [".step p", [
      "In Downloads, right-click the ZIP, select <b>Extract All</b>, then <b>Extract</b>. Each ZIP will create its own folder.",
      "Type <code>chrome://extensions</code> in Chrome's address bar and press Enter.",
      "Turn on the <b>Developer mode</b> switch in the top-right corner.",
      "Select <b>Load unpacked</b> at the top-left and choose the extracted <b>Job-Apply-AI</b> folder.",
      "Repeat the previous step, this time choosing the <b>JobMail-AI</b> folder.",
      "Select <b>Load unpacked</b> again and choose the extracted <b>LinkedIn-Follow-Assistant</b> folder.",
      "Select <b>Load unpacked</b> again and choose the extracted <b>Indeed-Smart-Answer-Assistant</b> folder.",
      "Select the puzzle icon in Chrome's toolbar, then pin the extensions you want to keep visible."
    ]],
    [".step small", ["Choose the folder where you can see manifest.json directly."]],
    [".tree h3", ["📦 Job-Apply-AI", "📦 JobMail-AI", "📦 LinkedIn-Follow-Assistant", "📦 Indeed-Smart-Answer-Assistant"]],
    [".tl.hl", ["📄 manifest.json ← choose this folder", "📄 manifest.json ← choose this folder", "📄 manifest.json ← choose this folder", "📄 manifest.json ← choose this folder"]],
    ["details summary", [
      "LOGIN_REQUIRED: Please log in again.", "NOT_REGISTERED",
      "I can't find Log out, or the error keeps coming back",
      "Is it free?", "Will it work on a phone?", "Where are emails sent from?",
      "Why did the extension stop working?", "What should I do when there's a new version?"
    ]],
    ["details div", [
      "In JobMail AI, open <b>Account</b> and select <b>Log out</b>. Then sign in again using the same email as your Job Apply AI account.",
      "First sign up or log in to Job Apply AI with Google, then use the same email in JobMail AI.",
      "Go to <code>chrome://extensions</code>, select <b>Reload</b> next to JobMail AI, then reopen the side panel. Don't clear browsing data; use <b>Log out</b> under Account.",
      "Yes. It's currently free during the launch offer.",
      "No. Extensions work only in Google Chrome on a laptop or PC. You can download the file on a phone, but you can't install it there.",
      "JobMail AI sends email from your own Gmail. You choose the account in Google's sign-in popup.",
      "The extracted folder may have been deleted or moved. Put it back in the same location, then select <b>Reload</b> at <code>chrome://extensions</code>.",
      "Replace the old folder with the new one, then select the extension's <b>Reload</b> button at <code>chrome://extensions</code>."
    ]],
    [".tips li", [
      "Don't <b>delete or move the extracted folder</b>, or the extension will stop working.",
      "If Chrome warns you to disable developer-mode extensions, you can ignore it. This is normal.",
      "When a new version is available, replace the old folder and select the extension's <b>Reload</b> button.",
      "To send more emails each day, add your free Gemini API key in JobMail's Account section (aistudio.google.com/apikey)."
    ]],
    ["footer", ["Need help? Ask the person who shared this page with you."]]
  ];

  function setLanguage() {
    groups.forEach(function (group) {
      var nodes = document.querySelectorAll(group[0]);
      if (nodes.length !== group[1].length) {
        console.error("Language translations do not match page elements:", group[0]);
        return;
      }
      nodes.forEach(function (node, index) {
        if (!node.hasAttribute("data-hinglish")) node.setAttribute("data-hinglish", node.innerHTML);
        node.innerHTML = english ? group[1][index] : node.getAttribute("data-hinglish");
      });
    });
    document.documentElement.lang = english ? "en" : "hi";
    button.setAttribute("aria-label", english ? "Switch to Hinglish" : "Switch to English");
    button.setAttribute("title", english ? "Switch to Hinglish" : "Switch to English");
  }

  button.addEventListener("click", function () {
    english = !english;
    setLanguage();
  });
})();
