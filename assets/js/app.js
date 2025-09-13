const cl= console.log;

BASE_URL = `https://xhr-post-crud-default-rtdb.firebaseio.com`;

POST_URL = `${BASE_URL}/posts.json`;

const loader = document.getElementById('loader');
const postForm = document.getElementById('postForm');
const tilteControl = document.getElementById('tilte');
const bodyControl = document.getElementById('content');
const userIdControl = document.getElementById('userId');
const postaddBtn = document.getElementById('postaddBtn');
const postUpdateBtn = document.getElementById('postUpdateBtn');
const postContainer = document.getElementById('postContainer');



const templating = arr=>{
  let result='';

  arr.forEach(blog => {
    result+=`<div class="col-md-4 mb-4">
                <div class="card  h-100" id='${blog.id}'>
                    <div class="card-header">
                       <h3 class="m-0 ellipsis"id="tooltip" data-toggle="tooltip" data-placement="bottom" title="Tooltip on bottom"> ${blog.title}</h3>
                    </div>
                    
                    <div class="card-body">
                        <p class="m-0">
                           ${blog.content}
                        </p>
                    </div>
                    <div class="card-footer d-flex justify-content-between ">
                        <button type="button" class="btn btn-outline-success btn-sm" onclick="onEdit(this)">Edit</button>
                        <button type="button" class="btn btn-outline-danger btn-sm" onclick="onRemove(this)">Remove</button>
                    </div>
                </div>
            </div> ` 

 });

    postContainer.innerHTML = result;
}



const makeApiCall = (methodName, api_url, msgBody=null)=>{
    const xhr = new XMLHttpRequest();
    xhr.open(methodName, api_url);
    xhr.onload= function(){
       if (xhr.status >= 200 && xhr.status < 300) {
        let res = JSON.parse(xhr.response);
        cl(res);
        if(methodName=== 'GET' && res && typeof res === 'object'){
             let postArr = [];
        for (const key in res) {
          postArr.unshift({ ...res[key], id:key });
        }
         cl(postArr);
         templating(postArr)
        }else if(methodName === "POST"){
            createCard({msgBody, id:res.id})
        }
       }
       else{
        cl('error')
       }
    }
    let msg = msgBody?JSON.stringify(msgBody): null;
    xhr.send(msg)
}

makeApiCall('GET', POST_URL,null);







const onPostSubmit=(eve)=>{
    eve.preventDefault();

    let postObj = {
        title: tilteControl.value,
        content:bodyControl.value,
        userId: userIdControl.value
    }
    cl(postObj);
    postForm.reset();
    makeApiCall("POST", POST_URL, postObj)
}



const createCard= (postObj) =>{
      let col = document.createElement('div')
       col.classList='col-md-4 mb-4';
       col.innerHTML =` <div class="card text-white bg-dark h-100" id="${res.id}">
                    <div class="card-header">
                      <h3 class="m-0 ellipsis"> ${postObj.title}</h3>
                    </div>
                    <div class="card-body">
                        <p class="m-0 ">
                           ${postObj.content}
                        </p>
                    </div>
                    <div class="card-footer d-flex justify-content-between ">
                        <button type="button" class="btn btn-outline-success btn-sm" onclick="onEdit(this)">Edit</button>
                        <button type="button" class="btn btn-outline-danger btn-sm" onclick="onRemove(this)">Remove</button>
                    </div>
                </div>`

                postContainer.prepend(col);
}



postForm.addEventListener('submit', onPostSubmit)