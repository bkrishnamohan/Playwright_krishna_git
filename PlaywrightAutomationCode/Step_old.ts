import { Given, Then } from '@cucumber/cucumber';
import { chromium, Browser, Page } from '@playwright/test';

// setDefaultTimeout(60000); // 60 seconds

let browser: Browser, page: Page;
let context;

Given('Launch the browser', async function () {

    browser = await chromium.launch({
        headless: false,
        args: ['--start-maximized']
    });

    context = await browser.newContext({
        viewport: null
    });

    page = await context.newPage();
});

// Then('Launch the facebook', async function () {

//     await page.goto('https://facebook.com/');
// });

// Then('Close the browser', async function () {

//     await browser.close();
// });

Then('Launch the Testautomation', async function () {

    await page.goto('https://testautomationpractice.blogspot.com/');
});

// Then('Close the browser 2', async function () {

//     await browser.close();
// });


Then('I Verify Playwright Locators', async function () {

    console.log("======get by placeholder======")

    //Await page.getByPlaceholder(‘attribute value of the placeholder’).methods()

    await page.getByPlaceholder('Enter Name').fill('krishna');
    await page.getByPlaceholder('Enter EMail').fill('testing@gmail.com')
    await page.getByPlaceholder('Enter Phone').fill('9877665431')

    // console.log("======get by Text======")

    //Await page.getByText(‘text of the web element).methods()

    await page.getByText('START').click()
    // await page.waitForTimeout(2000);
    await page.getByText('STOP').click()
    // await page.waitForTimeout(2000);

    //     console.log("======get by Role======")

    //     //Await page.getByRole('type of the web element', {name : 'text of the web element'}).methods()

    await page.getByRole('button', { name: 'START' }).click()

    await page.getByRole('button', { name: 'STOP' }).click()

    await page.getByRole('link', { name: 'Errorcode 400' }).scrollIntoViewIfNeeded()

    await page.getByRole('link', { name: 'Errorcode 400' }).hover();
    
    await page.getByRole('checkbox', { name: 'Sunday' }).scrollIntoViewIfNeeded()

    await page.getByRole('checkbox', { name: 'Sunday' }).click()

    await page.getByRole('checkbox', { name: 'Tuesday' }).click()

    await page.getByRole('checkbox', { name: 'Friday' }).click()

    await page.getByRole('textbox', { name: 'Enter Name' }).fill('hi everyone')

    await page.getByRole('textbox', { name: 'phone' }).fill('89089')

    await page.getByRole('textbox', { name: 'phone' }).type('77777')
});

// Then('I Verify Playwright Locators part2', async function () {

//     await page.goto('https://parabank.parasoft.com/parabank/index.htm')

//     console.log("======get by alt text======")

//     //Await page.getByAlttext(‘attribute name of the alt’).methods()

//     await page.getByAltText('ParaBank').click()

//     console.log("======get by titie======")

//     //Await page.getByTitle(‘attribute name of the title').methods()

//     await page.getByTitle('ParaBank').click()

//     await page.goto('https://login.salesforce.com/')

//     console.log("======get by label=====")

//     //await page.getByLabel(‘text of the label web element’).methods()

//     await page.getByLabel('Username').fill('playwright')

//     await page.getByLabel('Password').fill('morning@gmail.com')

//     console.log("======get by test id=====")

//     //Await page.getByTestID(‘attribute value of the data testid’).methods()
// });

// Then('I Verify selenium Locators', async function () {

//     console.log("======xpaths======")

//     console.log("======absoulte xpath=====")

//     // await page.locator(‘absolute xpath’).methods()

//     // await page.locator('/html/body/div[4]/div[2]/div[2]/div[2]/div[2]/div[2]/div[2]/div/div[4]/div[1]/div/div/div[1]/div[1]/div/div/div/div/div[2]/div[1]/input[1]').fill('absolute xpath')

//     console.log("======relative xpath=====")

//     // await page.locator(relative xpath’).methods()

//     await page.locator('//input[@id="name"]').fill('relative xpath')

//     await page.locator('//*[@id="email"]').fill('relative@yahoo.com')

//     console.log("======css selector=====")

//     await page.locator('[id="phone"]').fill('9809809800')

//     // . means class in css selector

//     //await page.locator('.attributevalueoftheclass').methods()

//     await page.locator('.wikipedia-search-input').fill('using css class name')

//     // # means class in id selector

//     //await page.locator('#attributevalueoftheid').methods()

//     await page.locator('#textarea').fill('using css id')

// });
// Then('Close the browser', async function () {

//     await browser.close();
// });



// -----------------I MISSED BELOW CLASS ----------------------

// Then('I Verify selenium Xpath methods', async function () {

//   console.log("======contains======")

//   await page.locator('//input[contains(@placeholder,"Enter Name")]').fill('Rajiya')

//   await page.locator('//*[contains(@placeholder,"EMail")]').fill('pavani@testmail.com')

//   console.log("======starts-with======")

//   await page.locator('//*[starts-with(@id,"pho")]').fill('9090909090')

//   await page.locator('//input[starts-with(@class,"wikipedia-search-input")]').fill('testing')

//   console.log("======text=====")

//   var text = await page.locator("//h2[text()='Alerts & Popups']").innerText()

//   console.log("1st way of text is :", text) // Alerts & Popups

//   text = await page.locator("//*[text()='Alerts & Popups']").innerText()

//   console.log("2nd way of text is :", text) // Alerts & Popups

//   text = await page.locator("//*[starts-with(text(),'Alerts & Popups')]").innerHTML()

//   console.log("3rd way of text is :", text) //Alerts &amp; Popups

//   text = await page.locator("//*[contains(text(),'Alerts & Popups')]").innerHTML()

//   console.log("4th way of text is :", text) //'Alerts &amp; Popups'

//   console.log("======and=====")

//   await page.locator('//*[@class="form-control" and @id="textarea"]').fill('hyderabad')

//   await page.locator('//*[contains(@id,"female") and @name="gender"]').click()

//   console.log("======or=====")

//   var orCount = await page.locator('//*[@type="text" or @id="name"]').all()

//   console.log(' orCount is: ', orCount.length)

//   await page.locator('//*[@type="text" or @id="name"]').first().fill('first web element')

//   await page.locator('//*[@type="text" or @id="name"]').last().fill('last web element')

//   await page.locator('//*[@type="text" or @id="name"]').nth(6).fill('seventh web element')

//   console.log("======css selector=====")

//   console.log("======contains=====")

//   await page.locator('[id*="field2"]').fill('using css contains method')

//   console.log("======starts-with=====")

//   await page.locator('[value^="sunday"]').click()

// })

// Then('I Verify selenium Xpath Axes', async function () {

//   console.log("======parent======")

//   var parentCount = await page.locator('//input[@id="sunday"]//parent::div').all()

//   console.log(' parentCount is: ', parentCount.length) // parentCount is : 1

//   console.log("======ancestor======")

//   var ancestorCount = await page.locator('//input[@id="sunday"]//ancestor::div').all()

//   console.log(' ancestorCount is: ', ancestorCount.length) // ancestorCount is : 21

//   console.log("======preceding======")

//   var precedingCount = await page.locator('//input[@id="sunday"]//preceding::div').all()

//   console.log(' precedingCount is: ', precedingCount.length) // precedingCount is : 99

//   precedingCount = await page.locator('//input[@id="sunday"]//preceding::label').all()

//   console.log(' precedingCount is: ', precedingCount.length) // precedingCount is : 8

//   precedingCount = await page.locator('//input[@id="sunday"]//preceding::input').all()

//   console.log(' precedingCount is: ', precedingCount.length) // precedingCount is : 5

//   console.log("======child======")

//   var childCount = await page.locator('//div[@class="form-group"]//child::input[@type="text"]').all()

//   console.log(' childCount is: ', childCount.length) // childCount is : 3

//   await page.locator('//div[@class="form-group"]//child::input[@type="text"]').first().fill('first web element')

//   await page.locator('//div[@class="form-group"]//child::input[@type="text"]').last().fill('last web element')

//   await page.locator('//div[@class="form-group"]//child::input[@type="text"]').nth(1).fill('second web element')

//   console.log("======descendant======")

//   var descendantCount = await page.locator('//div[@class="form-group"]//descendant::input[@type="text"]').all()

//   console.log(' descendantCount is: ', descendantCount.length) // childCount is : 3

//   await page.locator('//div[@class="form-group"]//descendant::input[@type="text"]').first().fill('desc first web element')

//   await page.locator('//div[@class="form-group"]//descendant::input[@type="text"]').last().fill('desc last web element')

//   await page.locator('//div[@class="form-group"]//descendant::input[@type="text"]').nth(1).fill('desc second web element')

//   console.log("======following======")

//   var followingCount = await page.locator('//div[@class="form-group"]//following::input[@type="text"]').all()

//   console.log(' followingCount is: ', followingCount.length) // followingCount is : 13

//   console.log("======following sibling======")

//   var followingSiblingCount = await page.locator('//input[@id="field1"]//following-sibling::input').all()

//   console.log(' followingSiblingCount is: ', followingSiblingCount.length) // followingSiblingCount is : 1

//   followingSiblingCount = await page.locator('//input[@id="field1"]//following-sibling::br').all()

//   console.log(' followingSiblingCount is: ', followingSiblingCount.length) // followingSiblingCount is : 3

//   await page.locator('//input[@id="field1"]//following-sibling::input').fill('following sibling')


// })

