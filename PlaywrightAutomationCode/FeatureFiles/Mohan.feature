Feature: API Testing

    @methods
    Scenario: Perform Delete Operation
        Given I send a delete request
        Then The response status code of delete should be 204

    @methods
    Scenario: Perform Get Operation
        Given I send a get request
        Then The response status code of get should be 200

    @methods
    Scenario: Perform Post Operation
        Given I send a post request with body
            """
            {
            "name" : "Sharmila",
            "job": "engineer"
            }

            """
        Then The response status code of post should be 201

    @methods
    Scenario: Perform Put Operation
        Given I send a put request with body
            """
            {
            "name" : "Saraswathi",
            "job": "Technical Manager"
            }

            """
        Then The response status code of put should be 200

    @methods
    Scenario: Perform Patch Operation
        Given I send a patch request with body
            """
            {
            "name" : "Krishna",
            "job": "delivery lead"
            }

            """
        Then The response status code of patch should be 200

