"use strict";

// ==UserScript==
// @name        Wide GitHub
// @namespace   https://github.com/xthexder/wide-github
// @description Change all GitHub repository and gist pages to be full width and dynamically sized.
// @author      xthexder
// @copyright   2013-2026, xthexder (https://github.com/xthexder)
// @contributor Marti Martz (https://github.com/Martii)
// @contributor Jason Frey (https://github.com/Fryguy)
// @contributor Paul "Joey" Clark (https://github.com/joeytwiddle)
// @contributor Robert Laverty (https://github.com/roblav96)
// @contributor Amir Meimari (https://github.com/amirmeimari)
// @contributor Ava Chow (https://github.com/achow101)
// @license     MIT; https://raw.githubusercontent.com/xthexder/wide-github/master/LICENSE
// @version     1.8.1
// @icon        https://raw.githubusercontent.com/xthexder/wide-github/master/icons/icon.png
// @homepageURL https://github.com/xthexder/wide-github
// @supportURL  https://github.com/xthexder/wide-github/issues
// @updateURL   https://raw.githubusercontent.com/xthexder/wide-github/master/build/wide-github.user.js
// @downloadURL https://raw.githubusercontent.com/xthexder/wide-github/master/build/wide-github.user.js
// @match       https://github.com/*
// @match       https://gist.github.com/*
// @grant       none
// @run-at      document-start
// ==/UserScript==

var styleSheet = "" +
// General full-page container
"body:not(.wgh-disabled) .application-main .container-xl {" +
  "max-width: none !important;" +
"}" +
// General full-page container (Nov 2026)
"body:not(.wgh-disabled) .container-xl {" +
  "max-width: none !important;" +
"}" +

// General content sub-container
"body:not(.wgh-disabled) .application-main .container-lg  {" +
  "max-width: none !important;" +
  "margin-left: 0px !important;" +
"}" +

// Dashboard/Feed (Nov 2026)
"body:not(.wgh-disabled) .application-main .feed-content," +
"body:not(.wgh-disabled) .application-main .feed-content .feed-main__universe" +
"{" +
  "max-width: none;" +
"}" +

// Repository home markdown-body (Nov 2026)
"body:not(.wgh-disabled) .container-lg {" +
  "max-width: none;" +
"}" +

// Repository home and readme additional for Chromium base (Nov 2026)
"body:not(.wgh-disabled) div[class^='prc-PageLayout-Content-']    {" +
  "max-width: none;" +
"}" +

// Repository home sidebar
"body:not(.wgh-disabled) .react-repos-overview-margin {" +
  "margin-right: 0;" +
"}" +

// Commit History and Branches page
"body:not(.wgh-disabled) #js-repo-pjax-container div[style^=\"--sticky-pane-height:\"] > div[class^='Box-sc-']:first-child {" +
  "max-width: none;" +
"}" +

// Repository Tags page
"body:not(.wgh-disabled) .application-main .col-11  {" +
  "width: 100%;" +
"}" +

// Issue list Assignee alignment
"body:not(.wgh-disabled) #js-repo-pjax-container .js-issue-row .text-right {" +
  "max-width: 303px !important;" +
"}" +

// New React layout (2024)

// Issues list page
"body:not(.wgh-disabled) .application-main div[style^=\"--sticky-pane-height:\"] > div[class^='Box-sc-'] > div[class^='Box-sc-'] > div[class^='Box-sc-'] > div[class^='Box-sc-']:nth-child(2) > div[class^='Box-sc-'] {" +
  "max-width: none;" +
"}" +

// Issue page
"body:not(.wgh-disabled) #js-repo-pjax-container div[data-target=\"react-app.reactRoot\"] > div[class^='Box-sc-'] > div[class^='Box-sc-'] > div[class^='Box-sc-'] > div[class^='Box-sc-'] {" +
  "max-width: none;" +
"}" +
// Issue page Title (Oct 2026)
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] h1[class^='prc-PageHeader-Title-'] {" +
  "max-width: none;" +
"}" +

// New React layout (2025)

// Issues list page
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] div[class^='prc-PageLayout-Content-'] > div[class^='Box-sc-'] {" +
  "max-width: none;" +
"}" +
// Issues list page (July 2025)
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] div[class^='ThreePanesLayout-module__ThreePanesLayoutMiddleOnlyPane-'] {" +
  "max-width: none;" +
"}" +
// Issues list page (Feb 2026)
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] div[class^='ThreePanesLayout-module__ThreePanesLayoutMiddleOnlyPane__'] {" +
  "max-width: none;" +
"}" +

// Issue page
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] > div[class^='Box-sc-'] > div[class^='Box-sc-'] > div[class^='Box-sc-'] > div[class^='Box-sc-'] {" +
  "max-width: none;" +
"}" +
// Issue page (July 2025)
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] div[class^='IssueViewer-module__issueViewerContainer-'] > div[class^='Box-sc-'] {" +
  "max-width: none;" +
"}" +
// Issue page (Jan 2026)
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] div[class^='ContentWrapper-module__contentContainer--'] {" +
  "max-width: none;" +
"}" +
// Issue page (Feb 2026)
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] div[class^='prc-PageLayout-Content-'] {" +
  "max-width: none;" +
"}" +
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] div[class^='ContentWrapper-module__contentContainer__'] {" +
  "max-width: none;" +
"}" +
// Issue page (Sep 2026)
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] div[class^='contentContainer'] {" +
  "max-width: none;" +
"}" +

// New issue page
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] div[class^='IssueCreatePage-module__createPaneContainer-'] {" +
  "max-width: none;" +
"}" +

// New issue page (Nov 2026)
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] div[class^='createPaneContainer__'] {" +
  "max-width: none;" +
"}" +

// New issue Create from Template (Nov 2026)
"body:not(.wgh-disabled) div[class^='CreateIssueDialogContainer__'] {" +
  "max-width: none;" +
"}" +

// Commit list page
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] div[class^='prc-PageLayout-PageLayoutWrapper-'] {" +
  "max-width: none;" +
"}" +

// Commit page (Dec 2026)
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] div[class*=\"commit-discussion-comments__\"] {" +
  "max-width: none;" +
"}" +

// PR list page HeaderInner (Nov 2026)
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] div[class^='HeaderInner'] {" +
  "max-width: none;" +
"}" +

// PR Page (May 2026)
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] div[class^='prc-PageLayout-ContentWrapper'] {" +
  "max-width: none;" +
"}" +

// PR Page Title (Nov 2026)
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] div[class^='prc-PageHeader-PageHeader-'] {" +
  "max-width: none;" +
"}" +

// PR Page Sticky Title for Gecko base (May 2025)
"body:not(.wgh-disabled) .application-main div[data-target=\"react-app.reactRoot\"] div[class^='prc-PageHeader-TitleArea-']  {" +
  "min-width: 100%;" +
"}" +

"";

(function () {
  var s = document.createElement('style');
  s.type = "text/css";
  s.innerHTML = styleSheet;
  (document.head || document.documentElement).appendChild(s);
})();
