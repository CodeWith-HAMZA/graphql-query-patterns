```
npm install express express-graphql graphql
```

```
http://localhost:3000/graphql
```

"query"

```
{
	items{
    	id
        text
        completed
    }
}
```

![Demo](image.png "Get Specific Items details")

"Get items with user details"

```
{
	items{
    	id
        text
        completed
        user{
        	name
          email
        }
    }
}
```

```
{
  "data": {
    "items": [
      {
        "id": "e4e39e95-c7bc-4ea0-a750-d38cd493dc4d",
        "text": "Milk",
        "completed": false,
        "user": {
          "name": "Rafi",
          "email": "therafiali@gmail.com"
        }
      },
      {
        "id": "4237305f-baab-4dee-8258-b06231f12668",
        "text": "Eggs",
        "completed": true,
        "user": {
          "name": "Rafi",
          "email": "therafiali@gmail.com"
        }
      },
      {
        "id": "1fb68592-7bf4-4341-8356-335be13751f4",
        "text": "Juice",
        "completed": false,
        "user": {
          "name": "Ali",
          "email": "ali@now.com"
        }
      }
    ]
  }
}
```

"With Filter"

```

{
	items(userId:1){
    	id
        text
        completed
        user{
        	name
        }
    }
}
```

"Mutation"

```
mutation {
	addItem(
    	id: "ee4e73ea-62d4-11ea-bc55-0242ac130003",
        text: "Aples",
        qty: 12,
        completed: false,
        userId: 2
    ) {
    	id
        text
        qty
        user {
        	name
        }
    }
}
```

response:

```
{
  "data": {
    "addItem": {
      "id": "ee4e73ea-62d4-11ea-bc55-0242ac130003",
      "text": "Aples",
      "qty": 12,
      "user": {
        "name": "Ali"
      }
    }
  }
}
```
