const API_URL = "http://127.0.0.1:8000";
let selectedCompany = null;

// 1. Handle Company Box Click
function openEditor(companyName) {
    selectedCompany = companyName;
    
    // UI Updates
    document.getElementById('editor').classList.remove('hidden');
    document.getElementById('companyTitle').innerText = companyName;
    document.getElementById('editor').scrollIntoView({ behavior: 'smooth' });

    // Fetch existing data for this company to pre-fill the form
    fetchProductDetails(companyName);
}

// 2. Fetch Data from Backend
async function fetchProductDetails(company) {
    try {
        // We need an endpoint to get a single product. 
        // For now, let's assume we get all and filter (or create a specific endpoint later)
        const response = await fetch(`${API_URL}/products`);
        const products = await response.json();
        
        const product = products.find(p => p.company_name === company);
        
        if (product) {
            // Populate form fields
            document.querySelector('[name="rate_percent"]').value = product.basic_rate_percent || '';
            document.querySelector('[name="min_premium"]').value = product.min_premium || '';
            document.querySelector('[name="limit_windscreen"]').value = product.limit_windscreen || '';
            document.querySelector('[name="excess_own_damage"]').value = product.excess_own_damage || '';
            // ... populate other fields similarly
        } else {
            // Clear form if no data exists yet
            document.getElementById('productForm').reset();
        }
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

// 3. Save Data to Backend
async function saveProduct(event) {
    event.preventDefault();
    
    // Gather all form data
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    
    // Add the company name manually since it's not an input field
    data.company_name = selectedCompany;

    // Convert numeric strings to numbers for the API
    data.rate_percent = parseFloat(data.rate_percent);
    data.min_premium = parseInt(data.min_premium);

    try {
        const response = await fetch(`${API_URL}/admin/update-product`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            alert(`${selectedCompany} configuration saved successfully!`);
            document.getElementById('editor').classList.add('hidden');
        } else {
            alert("Error saving data.");
        }
    } catch (error) {
        console.error("Error saving:", error);
    }
}