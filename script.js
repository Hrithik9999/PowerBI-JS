fetch("/.auth/me")
  .then(res => res.json())
  .then(user => {
    if (!user.clientPrincipal) {
      // Not logged in → login via Azure SWA auth
      window.location.href = "/.auth/login/aad";
      return;
    }

    // Logged in → load Power BI iframe
    document.getElementById("app").innerHTML = `
      <iframe 
        title="ZohoRecruit Dashboard" 
        width="600" 
        height="373.5" 
        src="https://app.powerbi.com/view?r=eyJrIjoiMzMwNjdmOGYtNzczMC00NWExLTg5MzctN2NkNGZhMjRjNTUzIiwidCI6IjA4NDIzY2JiLTE1YjItNGNjOS1hNWE2LWI3YjI3MDFhNDcyYiJ9" 
        frameborder="0" 
        allowFullScreen="true">
      </iframe>`;
  });
