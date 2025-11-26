const priceCalculatorApp = document.getElementById("price-calculator-app");

if (priceCalculatorApp) {
  document.addEventListener("DOMContentLoaded", function () {
    // Get references to the input elements
    const buildingAreaInput = document.getElementById("buildingArea");
    const storySelect = document.getElementById("story");
    const slopeRadios = document.querySelectorAll('input[name="slope"]');
    const materialSelect = document.getElementById("materialSelect");
    const userNameInput = document.getElementById("userName");
    const userEmailInput = document.getElementById("userEmail");
    const userPhoneInput = document.getElementById("userPhone");
    const dataConsentCheckbox = document.getElementById("dataConsent");
    const submitButton = document.getElementById("submitCalculation");
    const errorMessageSpan = document.getElementById("errorMessage");
    const successMessageSpan = document.getElementById("successMessage");
    const loadingSpinner = document.getElementById("loadingSpinner");

    const minPriceSpan = document.getElementById("minPrice");
    const maxPriceSpan = document.getElementById("maxPrice");

    /**
     * Validates if all required fields are filled.
     * @returns {boolean} True if all required fields are filled, otherwise false.
     */
    function validateForm() {
      let isValid = true;

      const requiredInputs = [
        buildingAreaInput,
        storySelect,
        materialSelect,
        userNameInput,
        userEmailInput,
        userPhoneInput,
      ];
      requiredInputs.forEach((input) => {
        if (!input.value.trim()) {
          isValid = false;
        }
      });

      let isSlopeSelected = false;
      slopeRadios.forEach((radio) => {
        if (radio.checked) {
          isSlopeSelected = true;
        }
      });
      if (!isSlopeSelected) {
        isValid = false;
      }

      if (!dataConsentCheckbox.checked) {
        isValid = false;
      }

      return isValid;
    }

    /**
     * Hides all message spans (error and success).
     */
    function hideAllMessages() {
      errorMessageSpan.style.display = "none";
      successMessageSpan.style.display = "none";
    }

    /**
     * Updates the submit button state (enabled/disabled) and hides messages on input.
     */
    function updateSubmitButtonState() {
      if (validateForm()) {
        submitButton.disabled = false;
      } else {
        submitButton.disabled = true;
      }
      // Only hide messages if they are currently visible and the form is being interacted with
      // This condition was causing the message to disappear. Removed it from here.
      // if (errorMessageSpan.style.display === 'block' || successMessageSpan.style.display === 'block') {
      //      hideAllMessages();
      // }
      // Instead, messages will be hidden at the start of calculateAndSubmit
    }

    /**
     * Calculates the total price based on all selected options and sends data via AJAX.
     */
    async function calculateAndSubmit() {
      if (!validateForm()) {
        errorMessageSpan.textContent = "Please fill in all required fields.";
        errorMessageSpan.style.display = "block";
        return;
      } else {
        hideAllMessages(); // Clear any previous messages before new submission
      }

      // Show loading spinner and disable button
      submitButton.disabled = true;
      loadingSpinner.style.display = "inline-block";

      // Simulate a random delay between 3 and 5 seconds
      const minDelay = 3000; // 3 seconds
      const maxDelay = 5000; // 5 seconds
      const randomDelay =
        Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;

      try {
        // Calculate prices first, but don't display them yet
        const buildingArea = parseFloat(buildingAreaInput.value) || 0;
        const storyValue = parseFloat(storySelect.value) || 0;

        let slopeValue = 1.0;
        slopeRadios.forEach((radio) => {
          if (radio.checked) {
            slopeValue = parseFloat(radio.value);
          }
        });

        const totalMaterialValue = parseFloat(materialSelect.value) || 0;

        let minimumPrice =
          (buildingArea / 100) *
          slopeValue *
          (totalMaterialValue + storyValue * 50);
        let maximumPrice = minimumPrice * 1.15;

        minimumPrice = Math.max(0, minimumPrice);
        maximumPrice = Math.max(0, maximumPrice);

        const formData = {
          action: "send_quote_email",
          buildingArea: buildingArea,
          story: storySelect.options[storySelect.selectedIndex].text,
          slope:
            Array.from(slopeRadios)
              .find((radio) => radio.checked)
              ?.nextSibling.textContent.trim() || "",
          material: materialSelect.options[materialSelect.selectedIndex].text,
          userName: userNameInput.value,
          userEmail: userEmailInput.value,
          userPhone: userPhoneInput.value,
          dataConsent: dataConsentCheckbox.checked,
          minimumPrice: minimumPrice.toFixed(2),
          maximumPrice: maximumPrice.toFixed(2),
        };

        console.log("Form data for submission:", formData);

        // Wait for the random delay (simulating network latency)
        await new Promise((resolve) => setTimeout(resolve, randomDelay));

        // Check if ajaxurl is defined before making the fetch request
        if (typeof ajaxurl === "undefined") {
          throw new Error(
            "WordPress ajaxurl is not defined. Please ensure wp_localize_script is correctly implemented in your theme's functions.php."
          );
        }

        const response = await fetch(ajaxurl, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams(formData).toString(),
        });

        const result = await response.json();

        if (result.success) {
          // First, show the success message
          successMessageSpan.textContent =
            "Dados enviados com sucesso para " + userEmailInput.value + "!";
          successMessageSpan.style.display = "block";

          // Then, after the message, display the calculation results
          minPriceSpan.textContent = `$${minimumPrice.toFixed(2)}`;
          maxPriceSpan.textContent = `$${maximumPrice.toFixed(2)}`;
        } else {
          errorMessageSpan.textContent =
            result.data || "Ocorreu um erro ao enviar os dados."; // Error message in Portuguese
          errorMessageSpan.style.display = "block";
          // Clear calculation results on error
          minPriceSpan.textContent = "$0.00";
          maxPriceSpan.textContent = "$0.00";
        }
      } catch (error) {
        console.error("Error calculating or submitting total:", error);
        errorMessageSpan.textContent =
          error.message ||
          "Ocorreu um erro ao processar sua solicitação. Por favor, tente novamente."; // Error message in Portuguese
        errorMessageSpan.style.display = "block";
        // Clear calculation results on catastrophic error
        minPriceSpan.textContent = "$0.00";
        maxPriceSpan.textContent = "$0.00";
      } finally {
        loadingSpinner.style.display = "none"; // Hide spinner
        // Re-enable button if form is still valid, otherwise keep disabled
        // This call should not hide messages.
        if (validateForm()) {
          submitButton.disabled = false;
        }
      }
    }

    // Add event listeners to update the submit button state and hide messages
    // The hideAllMessages() call was removed from updateSubmitButtonState
    // to prevent messages from disappearing immediately after being shown.
    buildingAreaInput.addEventListener("input", updateSubmitButtonState);
    storySelect.addEventListener("change", updateSubmitButtonState);
    slopeRadios.forEach((radio) =>
      radio.addEventListener("change", updateSubmitButtonState)
    );
    materialSelect.addEventListener("change", updateSubmitButtonState);
    userNameInput.addEventListener("input", updateSubmitButtonState);
    userEmailInput.addEventListener("input", updateSubmitButtonState);
    userPhoneInput.addEventListener("input", updateSubmitButtonState);
    dataConsentCheckbox.addEventListener("change", updateSubmitButtonState);

    // Add event listener for the submit button
    submitButton.addEventListener("click", calculateAndSubmit);

    // Initial calls
    updateSubmitButtonState(); // Set initial button state
  });
}
