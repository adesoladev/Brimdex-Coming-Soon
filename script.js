async function handleSubscribe() {
  const email = document.getElementById("emailInput").value;

  if (!email) return;

  try {
    const response = await fetch("https://formspree.io/f/xreydkqq", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    if (response.ok) {
      alert("Thanks for subscribing!");
      document.getElementById("emailInput").value = "";
    } else {
      alert("Something went wrong. Please try again.");
    }
  } catch (error) {
    alert("Network error. Please try again.");
  }
}

// Subscribe Message

async function handleSubscribe() {
  const email = document.getElementById("emailInput").value;
  const msg = document.getElementById("subscribeMsg");

  if (!email) return;

  try {
    const response = await fetch("https://formspree.io/f/xreydkqq", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    if (response.ok) {
      msg.textContent = "🎉 Thanks for subscribing!";
      msg.className = "text-sm mt-2 text-green-500";
      document.getElementById("emailInput").value = "";
    } else {
      msg.textContent = "Something went wrong. Please try again.";
      msg.className = "text-sm mt-2 text-red-500";
    }
  } catch (error) {
    msg.textContent = "Network error. Please try again.";
    msg.className = "text-sm mt-2 text-red-500";
  }
}
