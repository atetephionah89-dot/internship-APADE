// DELETE ROW
function deleteRow(btn){
  let row = btn.parentElement.parentElement;

  if(confirm("Are you sure you want to delete this record?")){
    row.remove();
  }
}

// EDIT ROW
function editRow(btn){
  let row = btn.parentElement.parentElement;
  let cells = row.querySelectorAll("td");

  let name = cells[0].innerText;
  let type = cells[1].innerText;

  // ask user for new values
  let newName = prompt("Edit Name:", name);
  let newType = prompt("Edit Type:", type);

  if(newName !== null && newType !== null){
    cells[0].innerText = newName;
    cells[1].innerText = newType;
  }
}
// APPROVE
function approveRow(btn){
  let row = btn.parentElement.parentElement;
  row.children[2].innerText = "Approved";
}

// REJECT
function rejectRow(btn){
  let row = btn.parentElement.parentElement;
  row.children[2].innerText = "Rejected";
}