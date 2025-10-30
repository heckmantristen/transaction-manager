1. Setup Instructions 
    Option 1
        - Download Zip file off github
        - Unzip file and cd into file
        - make sure to have node installed and run npm install 
        - run npm start
        - open http://localhost:5173/ in browser

2. Any libraries or assumptions you made
    Assumptions
    - since this app was already using heroui that I could use any and all features from that library. I installed some features that were not already inlcuded like heroui/Form, button, select, modal, Pagination. I used this libraru to help streamline styling as well as used it's features to help create my form and modal, helped with validation, and helped in pagination.

3. design and state management decisions
    - I decided to put my data in a context as well as operations to add / edit transactions. The reason I did this is so I did not have to prop drill from a high level to lower children. Also I could share functions out. Even thought they are only used in the modal it is nice for future growth to have this capability. I used useMemo a good amount in my table class because this could possibly be very data heavy and we do not want computed values to keep re-rendering instead only recalculate when the dependinces change. I stored data in local storage so data is not lost during refresh. 
    - I only wanted to create one modal / form for adding and editing transaction so there is logic on what to display if there is a transaction present or not when opening modal
    - clicking anywhere on a row will bring up an editor modal.
    - If you click on a rows header you can sort that row 
    - If change status dropdown it will filter on status. 
        - If I had a lot more time I would expand on this filter to add more values like filtering on a date range or price range.
        - with a time contraint I prioritized functionality / usability to styling. 
    