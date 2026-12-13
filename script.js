function toggleSound() {
    var sound = document.getElementById("oceanSound");
    var button = document.getElementById("soundBtn");
  
    if (sound.paused) {
      sound.play();
      button.innerHTML = "Stop Ocean Sound";
    } else {
      sound.pause();
      button.innerHTML = "Play Ocean Sound";
    }
  }
  
 
  function calculateTotal() {
    var price = Number(document.getElementById("type").value);
    var qty = Number(document.getElementById("qty").value);
    var total = price * qty;
  
    if (document.getElementById("donate").checked) {
      total = total + 150;
    }
  
    document.getElementById("total").innerHTML = "Total: ₹" + total;
    return total;
  }
  
 
  function bookTicket() {
    var name = document.getElementById("name").value;
    var date = document.getElementById("date").value;
    var total = calculateTotal();
    var message = document.getElementById("message");
  
    if (name == "" || date == "") {
      message.innerHTML = "Please fill in your name and date !";
      message.style.color = "red";
    } else {
      message.innerHTML = "Thank you " + name + "! Your ticket for " + date + " is booked. Total paid: ₹" + total;
      message.style.color = "green";
    }
  }