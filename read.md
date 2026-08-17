# playwright TDD framework design-step by step

## 1.creating a local workign directory within the workspace
*example:
*terminal-command:cd D:\AutomationTraning\Playwright-tdd-framework
## 2. INstall necessary dependencies based on the project requirements.
1. **Typescript**-`npm install typescript ts-node @types/node` and `npx tsc --init` for programming language support
2. **Playwright**-`npm init playwright@latest` for web/API automation with the playwright.
3. **PostgreSQL**-`npm install pg@types/pg` to connect database and perform db validation
4. **Excel**-`npm install excel xlsx` -to read or work with spreadsheet data
5. **PDF**-`npm install pdf-parse`- and (in this project) `pdf-parse-new` for PDF utilities

## 3. Update the global configurations at project level within the package.json and tsconfig.json

* package.json => "type":"module" -to import data from other file
* tsconfig.json=> "verbatimModuleSyntax": false[Change true to false] //typescript can remove type-only imports during compilation
* tsconfig.json-"types": ["node"] //include node.js type definitions in this project

## 4. Create folder structure to maintain different components of the framework

1.commons=>to maintain common methods related to UI (commons\ui\web-commons.ts), API (commons\api\api-commons.ts), database(commons\db\db-commons.ts), and performance testing  (commons\jmeter\jmeter-commons.ts)and  of AI-related(commons\ai\ai-commons.ts) commons methods at one place

2. config.json:to maintain all configuration related datas  or common data for different components like URL's, credentials,database connections,AI connections etc.(based on environment)

3.testdata: To maintain test data related to each and every compoenents  like UI(testdata\ui\data.json),API(testdata\api\data.json),database(testdata\db\data.json),AI(testdata\ai\data.json) and performance testing

4.utilities-To maintain common methods related to differnt types of utilities we are going to use in our framework based on our application needs.
-Excel utilities(utilities\)
-PDF Utilities
-DB Utilities

5.Page objects: we will obtain page-wise locators.(page-objects\page-elements) and page wise common methods(page-objects\page-steps) separaetly to implement the page object model design pattern within the framework

6. tests==>maintain all test case related components like UI,API,performance testing and AI etc

7. .env=>environemnt specific data credentials and secrets we are going to maintain within  the environment file locally, and later we are going to ignore them while pushing the code into git.

8. test/results=>To maintain all the test results ,Reports,videos, traces etc related to our test execution

9.test-results/screenshots=>To maintain specific screenshot related to your application,whever we want to collect and store it, we can use this particular folder

10.files=>To maintain files like Excel,PDF,csv ,images etc

