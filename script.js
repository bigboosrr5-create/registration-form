const SUPABASE_URL = "https://wbbtnkpwgjtoiucihzph.supabase.co";

const SUPABASE_KEY = "sb_publishable_1N14qjd6osLO9vPkN_BLqg_QnlznrRn";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


document
    .getElementById("registrationForm")
    .addEventListener("submit", async function (event) {

        event.preventDefault();

        const result = document.getElementById("result");

        result.innerHTML = "Submitting...";


        // Generate Registration Number
        const registrationNo =
            "REG-" +
            new Date().getFullYear() +
            "-" +
            Date.now();


        const registrationData = {

            registration_no: registrationNo,

            full_name:
                document.getElementById("full_name").value.trim(),

            father_name:
                document.getElementById("father_name").value.trim(),

            mother_name:
                document.getElementById("mother_name").value.trim(),

            date_of_birth:
                document.getElementById("date_of_birth").value || null,

            gender:
                document.getElementById("gender").value,

            category:
                document.getElementById("category").value.trim(),

            mobile:
                document.getElementById("mobile").value.trim(),

            whatsapp:
                document.getElementById("whatsapp").value.trim(),

            email:
                document.getElementById("email").value.trim(),

            address:
                document.getElementById("address").value.trim(),

            city:
                document.getElementById("city").value.trim(),

            college_name:
                document.getElementById("college_name").value.trim(),

            qualification:
                document.getElementById("qualification").value.trim(),

            semester:
                document.getElementById("semester").value.trim(),

            course:
                document.getElementById("course").value.trim(),

            status: "New"
        };
const { error } = await supabaseClient
    .from("registrations")
    .insert([registrationData]);

if (error) {
    console.error("Supabase Error:", error);

    result.innerHTML =
        "Registration failed: " + error.message;

    return;
}

result.innerHTML =
    "Registration Successful!<br>" +
    "Registration No: " + registrationNo;

        
        document
            .getElementById("registrationForm")
            .reset();

    });