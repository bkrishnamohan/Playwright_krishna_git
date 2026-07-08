Feature:Frames And Upload Files

@method1
Scenario: verify playwright frames
Given I launch the browser
And I verify playwright frames
And I close the browser

@method
Scenario: verify playwright files upload
Given I launch the browser
Then I launch the test automation practice application
And I verify playwright files upload
# And I close the browser
