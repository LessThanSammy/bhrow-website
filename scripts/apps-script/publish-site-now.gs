/**
 * BHROW Website — "Publish Site Now" Google Apps Script
 *
 * Paste this into Extensions -> Apps Script in each of the 4 BHROW CMS workbooks.
 * Replace DEPLOY_HOOK_URL with your Cloudflare Pages Deploy Hook URL
 * (Cloudflare Pages -> Settings -> Builds & deployments -> Deploy hooks).
 */

const DEPLOY_HOOK_URL = 'PASTE_YOUR_CLOUDFLARE_PAGES_DEPLOY_HOOK_URL_HERE';

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('BHROW Website')
    .addItem('Publish Site Now', 'publishBhrowWebsite')
    .addToUi();
}

function publishBhrowWebsite() {
  const ui = SpreadsheetApp.getUi();

  if (!DEPLOY_HOOK_URL || DEPLOY_HOOK_URL.indexOf('https://api.cloudflare.com/') !== 0) {
    ui.alert('Setup Needed', 'Please ask the BHROW webmaster to configure DEPLOY_HOOK_URL in Apps Script.', ui.ButtonSet.OK);
    return;
  }

  const confirm = ui.alert(
    'Publish BHROW Website?',
    'This will pull the latest Google Sheets data and Drive photos/PDFs and rebuild bhrow.com (takes ~2 minutes). Continue?',
    ui.ButtonSet.YES_NO
  );

  if (confirm !== ui.Button.YES) return;

  try {
    const resp = UrlFetchApp.fetch(DEPLOY_HOOK_URL, {
      method: 'post',
      muteHttpExceptions: true,
    });
    const code = resp.getResponseCode();
    if (code >= 200 && code < 300) {
      SpreadsheetApp.getActiveSpreadsheet().toast(
        'Publish triggered! Your updates will be live on bhrow.com in ~2 minutes.',
        'BHROW Website',
        8
      );
    } else {
      ui.alert('Publish Error', 'Cloudflare returned HTTP ' + code + '. Please notify the webmaster.', ui.ButtonSet.OK);
    }
  } catch (err) {
    ui.alert('Publish Error', 'Could not reach Cloudflare Pages: ' + err.message, ui.ButtonSet.OK);
  }
}
