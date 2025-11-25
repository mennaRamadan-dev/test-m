var nameInput = document.getElementById("name");
var urlInput = document.getElementById("url");
var addBtn = document.getElementById("addBtn");
var tableContent = document.getElementById("tableContent");

var bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

function displayBookmarks() {
  tableContent.innerHTML = "";
  bookmarks.forEach((bookmark, index) => {
    tableContent.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${bookmark.Name}</td>
        <td><a href="${bookmark.Url}" target="_blank" class="btn btn-sm btn-primary">Visit</a></td>
        <td><button onclick="deleteBookmark(${index})" class="btn btn-sm btn-danger">Delete</button></td>
      </tr>
    `;
  });
}

addBtn.onclick = function () {
  var url = urlInput.value.trim();
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = "https://" + url;
  }

  var bookmark = {
    Name: nameInput.value,
    Url: url,
  };

  bookmarks.push(bookmark);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();

  nameInput.value = "";
  urlInput.value = "";
};

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();
}

displayBookmarks();