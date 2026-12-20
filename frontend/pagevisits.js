var myStorage = window.localStorage, pageCount;
const apiUrl = 'https://8k6uyyar2l.execute-api.us-east-2.amazonaws.com/test/DynamoDBManager';
const outputElement = document.getElementById("pagevisitorcount");

// Make a GET request
fetch(apiUrl, {
   method: 'POST',
   headers: {
      'Content-Type': 'application/json',
      'x-api-key': 'wE6CYE30Q95vY3AvIv9yx5Z7lSQg85Ys6JBf8Omi'
   },
   body: {
      "operation": "read",
      "payload": {
        "Key": {
            "pk": "pagevisits"
         }
      }
   }
})
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  })
  .then(data => {
    // Display data in an HTML element
    outputElement.textContent = JSON.stringify(data, null, 2);
  })
  .catch(error => {
    console.error('Error:', error);
  });

  /*fetch('https://jsonplaceholder.typicode.com/users', {
   method: 'POST',
   headers: {
     'Content-Type': 'application/json',
   },
   body: JSON.stringify({
     name: 'Nathan Sebhastian',
     email: 'ns@mail.com'
   }),
 }).then(response => response.json())
   .then(data => console.log(data))*/


// Listen for page load event
/*window.addEventListener('load', function(){
   
   // Check if user has visited before
   if(!myStorage.getItem('hasVisited')){
      
      // Mark user as having visited page
      myStorage.setItem('hasVisited', true);
      
      // Check for and set page count
      if(!myStorage.getItem('pageCount')){
         myStorage.setItem('pageCount', 1);
      } else {
         pageCount = parseInt(myStorage.getItem("pageCount"), 10);
         pageCount++;
         myStorage.setItem('pageCount', pageCount);
      }
   } else {
      pageCount = parseInt(myStorage.getItem("pageCount"), 10);
   }
   this.document.getElementById("pagevisitorcount").innerHTML = (`Welcome! You are visitor number ${pageCount}.`);
});*/

// Fetch weather data