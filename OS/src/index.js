async function getUsers() {
    let info = []
    const data = await fetch('http://localhost:3000/api/users');
   const users =  await data.json();
    try {
        if (!data.ok) {
            throw new Error(`Error: ${data.status} ${data.statusText}`);
        }
        let getUser = users.map(user =>{
          return user.name; 
     })
    info.push(...getUser);
    } catch (error) {
        console.error('Failed to fetch users:', error);
    }
     
        return info;
}
getUsers().then(users => console.log(users));