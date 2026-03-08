export function myPostCard({ title, description, image, owner, members, candidates, category, size, now, max }) {

  if (!document.getElementById("myPost-style")) {
    const link = document.createElement("link");
    link.id = "myPost-style";
    link.href = "../../styles/myPost.css";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }

  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="card-top">
      <div class="card-left">
        <img src="${image}" alt="image">
      </div>

      <div class="card-right">

          <div class="card-header">
              <h2>${title}</h2>
              <span class="badge">${members.length || candidates.length}/${max}</span>
          </div>

          <p class="card-desc">
              ${description}
          </p>

          <div class="card-members">
            <div>
              <span>Created by</span>
              <div class="avatars">
                <a href=${"https://www.google.com"}>
                  <img src="${owner}">
                </a>
              </div>
            </div>
            <div>
              <span class="text-member"></span>
              <div class="avatars members-avatar"></div>
            </div>
          </div>
      </div>
    </div>

    <div class="card-bottom">
      <div class="tag">
        <span class="category-tag">${category}</span>
        <span class="size-tag">${size}</span>
      </div>
      <div class="btn">
        <button class="btn-cancle">Cancle</button>
        <button class="btn-select">Select</button>
        
      </div>
    </div>
  `;
  const membersContainer = card.querySelector(".members-avatar");
  const displayLimit = 4;
  if (members.length) {
    const showBtn = card.querySelector(".btn");
    showBtn.innerHTML = `
      <button class="btn-cancle">Cancle</button>
      <button class="btn-finish">Finish</button> 
    `
    card.querySelector(".text-member").textContent = "Other members"
    if (members.length >= 5) {
      for (let i = 0;i < displayLimit;i++) {
        const a = document.createElement('a');
        const img = document.createElement('img');
        img.src = members[i];
        a.href = "https://www.google.com";
        a.appendChild(img);
        membersContainer.appendChild(a);
      }
      const remaining = document.createElement('div');
      remaining.innerText=`+${members.length - displayLimit}`
      remaining.className="member-remaining"
      membersContainer.appendChild(remaining);
    } else {
      for (const member of members)  {
        const a = document.createElement('a');
        const img = document.createElement('img');
        img.src = member;
        a.href = "https://www.google.com";
        a.appendChild(img);
        membersContainer.appendChild(a);
      }
    };
  } 
  
  const badgeElement = card.querySelector(".badge");
  if (members.length) {
    badgeElement.style.backgroundColor = "#38be34";
  } else   if (members.length || candidates.length < max) {
    badgeElement.style.backgroundColor = "#5b6cff";
  } else {
    badgeElement.style.backgroundColor = "#ff4d4d";
  }
  const button = card.querySelector(".btn-enroll")

  
  return card;
}