```javascript
document.addEventListener("DOMContentLoaded", () => {

  // Check if user already made a choice
  if (localStorage.getItem("cookieConsent")) return;

  const modalHTML = ``
    <style>
      #cookie-modal {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
        background: rgb(0 0 0 / 75%);
        backdrop-filter: blur(8px);
        cursor: auto;
      }

      #cookie-modal .cookie-modal-card {
        position: relative;
        width: 100%;
        max-width: 32rem;
        padding: clamp(1.5rem, 5vw, 2rem);
        border: 1px solid rgb(255 255 255 / 12%);
        border-radius: 1rem;
        background: #111112;
        box-shadow: 0 24px 80px rgb(0 0 0 / 55%);
        color: #f5f3ef;
        text-align: center;
      }

      #cookie-modal h3 {
        margin: 0;
        color: #f5f3ef;
        font-size: 1.25rem;
        font-weight: 600;
      }

      #cookie-modal p {
        margin: 0.75rem 0 0;
        color: #c4c2c0;
        font-size: 0.9rem;
        line-height: 1.65;
      }

      #cookie-modal a {
        color: #6e9bff;
        font-weight: 500;
        text-decoration: underline;
        text-underline-offset: 3px;
        cursor: pointer !important;
      }

      #cookie-modal .cookie-modal-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0.75rem;
        margin-top: 1.5rem;
      }

      #cookie-modal button {
        min-height: 2.75rem;
        padding: 0.7rem 1.25rem;
        border: 1px solid transparent;
        border-radius: 0.625rem;
        font: inherit;
        font-size: 0.875rem;
        font-weight: 600;
        cursor: pointer !important;
        transition: background-color 160ms ease,
                    border-color 160ms ease,
                    color 160ms ease;
      }

      #cookie-modal #cookie-reject {
        border-color: rgb(255 255 255 / 18%);
        background: #1b1b1d;
        color: #f5f3ef;
      }

      #cookie-modal #cookie-reject:hover {
        background: #27272a;
      }

      #cookie-modal #cookie-accept {
        background: #1c58e3;
        color: #fff;
      }

      #cookie-modal #cookie-accept:hover {
        background: #3970f2;
      }

      #cookie-modal button:focus-visible,
      #cookie-modal a:focus-visible {
        outline: 2px solid #6e9bff;
        outline-offset: 3px;
      }

      /* Custom cursor visibility */
      body:has(#cookie-modal) #cursor,
      body:has(#cookie-modal) .custom-cursor,
      body:has(#cookie-modal) .cursor-dot,
      body:has(#cookie-modal) .cursor-outline,
      body:has(#cookie-modal) #cursor-dot,
      body:has(#cookie-modal) #cursor-outline,
      body:has(#cookie-modal) #cursorRing,
      body:has(#cookie-modal) #cursorDot {
        z-index: 10001 !important;
        pointer-events: none !important;
      }

      @media (max-width: 420px) {
        #cookie-modal .cookie-modal-actions {
          flex-direction: column;
        }

        #cookie-modal button {
          width: 100%;
        }
      }
    </style>

    <div id="cookie-modal"
         role="dialog"
         aria-modal="true"
         aria-labelledby="cookie-modal-title"
         aria-describedby="cookie-modal-description">

      <div class="cookie-modal-card">

        <h3 id="cookie-modal-title">
          We value your privacy
        </h3>

        <p id="cookie-modal-description">
          We use cookies to enhance your browsing experience,
          serve personalized content, and analyze our traffic.
          Read our <a href="/cookie-policy">Cookie Policy</a>.
        </p>

        <div class="cookie-modal-actions">
          <button id="cookie-reject" type="button">
            Reject All
          </button>

          <button id="cookie-accept" type="button">
            Accept Cookies
          </button>
        </div>

      </div>
    </div>
  `;

  // Inject modal into the body
  document.body.insertAdjacentHTML("beforeend", modalHTML);

  const modal = document.getElementById("cookie-modal");
  const acceptBtn = document.getElementById("cookie-accept");
  const rejectBtn = document.getElementById("cookie-reject");

  const handleConsent = (choice) => {

    localStorage.setItem("cookieConsent", choice);

    modal.remove();

    if (choice === "accepted") {
      // Load analytics/tracking scripts here
      console.log("Cookies accepted: Loading tracking scripts...");
    }

    if (choice === "rejected") {
      console.log("Cookies rejected.");
    }
  };

  acceptBtn.addEventListener("click", () => {
    handleConsent("accepted");
  });

  rejectBtn.addEventListener("click", () => {
    handleConsent("rejected");
  });

});