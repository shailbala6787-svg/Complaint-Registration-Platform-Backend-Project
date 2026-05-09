document.addEventListener('DOMContentLoaded', () => {
    const complaintForm = document.getElementById('complaintForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const loader = submitBtn.querySelector('.loader');
    const responseMessage = document.getElementById('responseMessage');

    complaintForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            city: document.getElementById('city').value,
            mobile: document.getElementById('mobile').value,
            complaint: document.getElementById('complaint').value,
            timestamp: new Date().toISOString()
        };

        // Reset state
        setLoading(true);
        hideMessage();

        try {
            // Send data to Node.js backend
            const response = await fetch('http://localhost:5000/api/complaints', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();
            
            if (response.ok) {
                showMessage('Your complaint has been successfully registered! ID: ' + result.id, 'success');
            } else {
                throw new Error(result.message || 'Failed to register complaint.');
            }
        } catch (error) {
            console.error('Error:', error);
            showMessage('Could not connect to the backend. Please ensure the server is running.', 'error');
        } finally {
            setLoading(false);
        }
    });

    function setLoading(isLoading) {
        submitBtn.disabled = isLoading;
        if (isLoading) {
            btnText.textContent = 'Submitting...';
            loader.hidden = false;
        } else {
            btnText.textContent = 'Submit Complaint';
            loader.hidden = true;
        }
    }

    function showMessage(text, type) {
        responseMessage.textContent = text;
        responseMessage.className = `message-box ${type}`;
        responseMessage.hidden = false;
    }

    function hideMessage() {
        responseMessage.hidden = true;
    }
});
