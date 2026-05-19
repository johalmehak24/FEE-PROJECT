function selectDoctor(name, speciality, contact, email){

  localStorage.setItem('doctorName', name);
  localStorage.setItem('doctorSpeciality', speciality);
  localStorage.setItem('doctorContact', contact);
  localStorage.setItem('doctorEmail', email);

  window.location.href = 'consultation.html';

}

function loadDoctorDetails(){

  document.getElementById('doctorName').innerHTML =
  localStorage.getItem('doctorName');

  document.getElementById('doctorSpeciality').innerHTML =
  "Speciality : " + localStorage.getItem('doctorSpeciality');

  document.getElementById('doctorContact').innerHTML =
  "📞 Contact : " + localStorage.getItem('doctorContact');

  document.getElementById('doctorEmail').innerHTML =
  "📧 Email : " + localStorage.getItem('doctorEmail');

}

function goToTreatment(){

  let disease = document.getElementById('diseaseSelect').value;

  localStorage.setItem('selectedDisease', disease);

  window.location.href = 'treatment.html';

}

function loadTreatmentDetails(){

  let disease = localStorage.getItem('selectedDisease');

  document.getElementById('diseaseName').innerHTML =
  "Disease : " + disease;

  if(disease == 'Fever'){

    document.getElementById('medicine').innerHTML =
    "💊 Medicines : Paracetamol and Multivitamins";

    document.getElementById('tests').innerHTML =
    "🧪 Recommended Test : Blood Test";

    document.getElementById('precautions').innerHTML =
    "⚠️ Drink water and take proper rest";

    document.getElementById('testCostName').innerHTML =
    "Blood Test";

    document.getElementById('totalCost').innerHTML =
    "₹2000";

  }

  else if(disease == 'Heart Problem'){

    document.getElementById('medicine').innerHTML =
    "💊 Medicines : Heart Care Tablets";

    document.getElementById('tests').innerHTML =
    "🧪 Recommended Test : ECG";

    document.getElementById('precautions').innerHTML =
    "⚠️ Avoid oily food and stress";

    document.getElementById('testCostName').innerHTML =
    "ECG Test";

    document.getElementById('totalCost').innerHTML =
    "₹3500";

  }

  else if(disease == 'Skin Allergy'){

    document.getElementById('medicine').innerHTML =
    "💊 Medicines : Anti Allergy Cream";

    document.getElementById('tests').innerHTML =
    "🧪 Recommended Test : Skin Allergy Test";

    document.getElementById('precautions').innerHTML =
    "⚠️ Avoid dust and pollution";

    document.getElementById('testCostName').innerHTML =
    "Allergy Test";

    document.getElementById('totalCost').innerHTML =
    "₹2500";

  }

  else{

    document.getElementById('medicine').innerHTML =
    "💊 Medicines : Pain Relief Tablets";

    document.getElementById('tests').innerHTML =
    "🧪 Recommended Test : Basic Health Checkup";

    document.getElementById('precautions').innerHTML =
    "⚠️ Proper sleep and hydration required";

    document.getElementById('testCostName').innerHTML =
    "Health Checkup";

    document.getElementById('totalCost').innerHTML =
    "₹2200";

  }

}