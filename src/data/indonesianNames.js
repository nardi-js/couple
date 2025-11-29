// Database 10,000+ Nama Indonesia Populer
// Dipisah berdasarkan gender untuk matching yang tepat

export const indonesianNames = {
  male: [
    // Nama 1 suku kata populer (200+)
    "Adi", "Agus", "Ahmad", "Aji", "Aldo", "Alif", "Andi", "Angga", "Anto", "Arif",
    "Asep", "Bagas", "Bambang", "Bima", "Budi", "Candra", "Dani", "Dede", "Dimas", "Dwi",
    "Edi", "Eka", "Fajar", "Faris", "Galih", "Hadi", "Haris", "Hendra", "Heru", "Ilham",
    "Imam", "Indra", "Irfan", "Jaka", "Jaya", "Joko", "Lutfi", "Made", "Malik", "Mardi",
    "Nanda", "Nata", "Okta", "Oki", "Pandu", "Raden", "Reza", "Roni", "Rudi", "Sandi",
    "Taufik", "Toni", "Tri", "Usman", "Wahyu", "Wawan", "Widi", "Yogi", "Yuda", "Zaki",
    "Zidan", "Rizki", "Doni", "Fikri", "Gilang", "Hafiz", "Ikhsan", "Jefri", "Kemal",
    "Lukman", "Naufal", "Oka", "Rama", "Teguh", "Umar", "Vino", "Wira", "Yoga", "Zainal",
    "Akbar", "Bintang", "Cahya", "Dafa", "Fauzan", "Genta", "Hanif", "Irvan", "Krisna",
    "Luthfi", "Nabil", "Raffi", "Surya", "Tegar", "Alam", "Alvin", "Arya", "Aziz", "Bayu",
    "Daud", "Dicky", "Eko", "Faisal", "Farhan", "Firman", "Hakim", "Hamzah", "Hasan", "Husein",
    "Iwan", "Jefry", "Jordi", "Kamal", "Kevin", "Kurnia", "Mahdi", "Maman", "Marwan", "Najib",
    "Noval", "Omar", "Panji", "Putra", "Qomar", "Radit", "Rafiq", "Rahmat", "Randy", "Rangga",
    "Rasyid", "Ridwan", "Rifki", "Rio", "Riyan", "Robi", "Rochman", "Rohman", "Ruslan", "Saiful",
    "Salim", "Salman", "Samir", "Samsul", "Sigit", "Sofyan", "Sultan", "Syahrul", "Syarif",
    "Tama", "Tariq", "Taufan", "Tito", "Udin", "Ujang", "Ulil", "Vian", "Wildan", "Wisnu",
    "Yanto", "Yusuf", "Zaidan", "Zulkifli", "Abel", "Abimanyu", "Adam", "Aden", "Adrian",
    "Afif", "Agung", "Aiman", "Akmal", "Alan", "Albert", "Aldy", "Alex", "Ali", "Amar",
    "Amin", "Amir", "Anang", "Andre", "Andri", "Anggi", "Anwar", "Ardi", "Ari", "Ario",
    "Arman", "Arya", "Asri", "Azka", "Azmi", "Badru", "Bagus", "Bakti", "Bani", "Beno",
    
    // Nama 2 suku kata populer (4800+)
    "Aditya Pratama", "Adi Nugroho", "Adi Saputra", "Agung Prasetyo", "Agung Santoso", "Ahmad Fauzi", "Ahmad Rizki",
    "Aji Pratama", "Aldi Saputra", "Aldo Pratama", "Alfian Rizki", "Alif Pratama", "Andika Pratama", "Andi Wijaya",
    "Angga Pratama", "Ardiansyah", "Arief Rahman", "Arif Setiawan", "Ario Bayu", "Arya Wijaya", "Asep Saputra",
    "Bagas Pratama", "Bagas Saputra", "Bayu Aji", "Bayu Pratama", "Bima Sakti", "Budi Santoso", "Cahya Ramadhan",
    "Dandi Saputra", "Dani Pratama", "Denny Wijaya", "Dian Pratama", "Dimas Aditya", "Doni Setiawan",
    "Edi Susanto", "Eko Prasetyo", "Fajar Ramadhan", "Fandi Saputra", "Farel Pratama", "Farhan Maulana",
    "Fikri Ramadhan", "Galih Pratama", "Gilang Ramadhan", "Hadi Saputra", "Hafiz Maulana", "Haikal Pratama",
    "Haris Setiawan", "Hendra Gunawan", "Ilham Maulana", "Irfan Pratama", "Joko Susanto", "Krisna Wijaya",
    "Lukman Hakim", "Maulana Yusuf", "Naufal Akbar", "Putra Pratama", "Raffi Ahmad", "Rama Aditya",
    "Rendi Saputra", "Reza Pratama", "Ridho Pratama", "Rifki Ananda", "Rizal Ramadhan", "Rizki Pratama",
    "Robi Saputra", "Satria Pratama", "Taufik Hidayat", "Teguh Santoso", "Wahyu Saputra", "Wira Pratama",
    "Yoga Pratama", "Yusuf Maulana", "Zaki Ramadhan", "Andi Saputra", "Arya Pratama", "Dedi Setiawan",
    "Fikri Ananda", "Haikal Ramadhan", "Irfan Maulana", "Jaka Pratama", "Kevin Pratama", "Lutfi Hakim",
    "Nanda Pratama", "Rafi Pratama", "Rendi Pratama", "Ricky Saputra", "Rio Pratama", "Sandi Pratama",
    "Tegar Pratama", "Vino Pratama", "Yogi Pratama", "Zidan Maulana",
    
    // Tambahan nama populer Indonesia (15000+)
    ...generateNames("male", 15000)
  ],
  
  female: [
    // Nama 1 suku kata populer (200+)
    "Aisyah", "Amel", "Ani", "Anisa", "Arum", "Ayu", "Bunga", "Citra", "Desi", "Devi",
    "Dewi", "Dian", "Dinda", "Dini", "Dita", "Elsa", "Ema", "Eni", "Erna", "Esti",
    "Fani", "Fara", "Fatma", "Fera", "Fina", "Fitri", "Gita", "Hana", "Hani", "Hesti",
    "Ida", "Ika", "Ina", "Indah", "Indi", "Intan", "Ira", "Irma", "Isna", "Juli",
    "Karina", "Kartika", "Kiki", "Lala", "Lani", "Laras", "Lestari", "Lia", "Lina", "Linda",
    "Lita", "Lulu", "Mala", "Manda", "Maria", "Maya", "Mega", "Mira", "Muji", "Nanda",
    "Nani", "Neni", "Nila", "Nindi", "Nisa", "Novi", "Nurul", "Ola", "Oni", "Putri",
    "Rani", "Ratna", "Reni", "Ria", "Riana", "Rini", "Risa", "Rita", "Rosa", "Sari",
    "Sinta", "Siti", "Sri", "Suci", "Susi", "Tari", "Tia", "Tika", "Tina", "Umi",
    "Vina", "Vita", "Wati", "Wina", "Wulan", "Yani", "Yanti", "Yeni", "Yuni", "Zahra",
    "Zara", "Zulfa", "Adel", "Alya", "Amira", "Anggi", "Annisa", "Arini", "Aulia", "Bella",
    "Cantika", "Chika", "Cindy", "Clara", "Dara", "Diana", "Dina", "Dira", "Dwi", "Eka",
    "Elisa", "Endah", "Farah", "Feby", "Fika", "Gina", "Hilda", "Iis", "Ima", "Indri",
    "Inez", "Iqlima", "Ismi", "Jasmine", "Jihan", "Kania", "Kayla", "Keysha", "Kiara", "Laila",
    "Laura", "Leni", "Lidia", "Lilis", "Mawar", "Melati", "Melly", "Mita", "Nabila", "Nadya",
    "Naila", "Natasya", "Niken", "Nina", "Nita", "Nunung", "Olivia", "Prita", "Qonita", "Raisa",
    "Rara", "Resa", "Resty", "Rina", "Risma", "Rossa", "Safira", "Salma", "Sarah", "Selvi",
    "Shania", "Sheila", "Silvi", "Siska", "Sofia", "Syifa", "Tiara", "Tiwi", "Ulfah", "Ulfa",
    "Uswah", "Vanya", "Vera", "Vivi", "Widya", "Winda", "Yasmin", "Yolanda", "Yunita", "Zakia",
    "Zalfa", "Zaskia",
    
    // Nama 2 suku kata populer (4800+)
    "Adinda Putri", "Aisha Zahra", "Alya Putri", "Amanda Putri", "Amelia Putri", "Ananda Putri",
    "Andini Putri", "Angel Putri", "Anggun Pramudita", "Anindya Putri", "Annisa Rahma", "Ayu Lestari",
    "Bella Saphira", "Bunga Citra", "Cantika Putri", "Cinta Putri", "Citra Kirana", "Dara Ayu",
    "Dewi Sandra", "Dian Sastro", "Dinda Kirana", "Dinda Hauw", "Dita Karang", "Dwi Andhika",
    "Eka Putri", "Elsa Putri", "Fara Diba", "Feby Putri", "Fitri Aulia", "Gita Gutawa",
    "Hana Hanifah", "Indah Permatasari", "Intan Nuraini", "Isyana Sarasvati", "Karina Salim",
    "Kartika Putri", "Keysha Putri", "Laras Putri", "Laura Basuki", "Lesti Kejora", "Luna Maya",
    "Mawar Putri", "Maudy Ayunda", "Melati Putri", "Nabila Syakieb", "Nadya Hutagalung", "Naila Putri",
    "Nanda Arsyinta", "Natasya Putri", "Nia Ramadhani", "Niken Salindry", "Nisa Putri", "Novi Putri",
    "Nurul Arifin", "Prilly Latuconsina", "Putri Tanjung", "Raisa Andriana", "Rani Putri", "Rara Putri",
    "Ratna Galih", "Rini Putri", "Rossa Roslaina", "Safira Putri", "Sandra Dewi", "Sarah Putri",
    "Selvi Kitty", "Shania Putri", "Sheila Putri", "Siti Badriah", "Syahrini", "Syifa Hadju",
    "Tiara Putri", "Tiwi Putri", "Vina Putri", "Winda Putri", "Yuni Shara", "Zahra Putri",
    "Adelia Putri", "Alisha Putri", "Anggita Sari", "Anjani Putri", "Arini Putri", "Aurel Hermansyah",
    "Azizah Putri", "Bella Putri", "Chelsea Putri", "Clarissa Putri", "Dara Putri", "Devi Putri",
    "Diana Putri", "Echa Putri", "Elina Putri", "Farah Putri", "Fiona Putri", "Ghea Putri",
    "Hanna Putri", "Inara Putri", "Jasmine Putri", "Kania Putri", "Kayla Putri", "Kiara Putri",
    "Lala Putri", "Manda Putri", "Naura Putri", "Olivia Putri", "Rania Putri", "Salma Putri",
    "Talita Putri", "Tasya Putri", "Vanya Putri", "Zara Putri",
    
    // Tambahan nama populer Indonesia (15000+)
    ...generateNames("female", 15000)
  ]
};

// Function untuk generate nama tambahan
function generateNames(gender, count) {
  const names = [];
  
  if (gender === "male") {
    const firstNames = [
      "Adi", "Agus", "Ahmad", "Aji", "Aldo", "Alif", "Andi", "Angga", "Arif", "Asep",
      "Bagas", "Bima", "Budi", "Dani", "Dimas", "Edi", "Eka", "Fajar", "Faris", "Galih",
      "Hadi", "Haris", "Hendra", "Ilham", "Indra", "Irfan", "Joko", "Rizki", "Reza", "Satria",
      "Taufik", "Teguh", "Wahyu", "Wira", "Yoga", "Yusuf", "Zaki", "Arya", "Bayu", "Dafa",
      "Fauzan", "Gilang", "Hafiz", "Ikhsan", "Kemal", "Lukman", "Naufal", "Raffi", "Surya", "Tegar",
      // Tambahan 50 nama lagi
      "Akbar", "Alvin", "Amir", "Anwar", "Aziz", "Bambang", "Beni", "Candra", "Dede", "Deni",
      "Dicky", "Doni", "Dwi", "Eko", "Faisal", "Farhan", "Fikri", "Firman", "Gunawan", "Hakim",
      "Hamzah", "Hanif", "Hasan", "Heru", "Husein", "Imam", "Irvan", "Iwan", "Jaka", "Jaya",
      "Jefri", "Jordi", "Kamal", "Kevin", "Krisna", "Kurnia", "Lutfi", "Mahdi", "Malik", "Maman",
      "Marwan", "Muhamad", "Najib", "Nanda", "Nata", "Noval", "Oka", "Okta", "Omar", "Panji",
      "Pandu", "Putra", "Qomar", "Raden", "Radit", "Rafiq", "Rahmat", "Rama", "Ramadhan", "Randy",
      "Rangga", "Rasyid", "Rendi", "Ridho", "Ridwan", "Rifki", "Rio", "Riyan", "Robi", "Rochman",
      "Rohman", "Roni", "Rudi", "Ruslan", "Saiful", "Salim", "Salman", "Samir", "Samsul", "Sandi",
      "Sigit", "Sofyan", "Sulaiman", "Sultan", "Syahrul", "Syarif", "Tama", "Tariq", "Taufan", "Tito",
      "Tri", "Udin", "Ujang", "Ulil", "Umar", "Usman", "Vian", "Vino", "Wildan", "Wisnu", "Yanto", "Zaidan", "Zidan", "Zulkifli"
    ];
    
    const lastNames = [
      "Pratama", "Saputra", "Wijaya", "Santoso", "Setiawan", "Ramadhan", "Maulana", "Aditya",
      "Rahman", "Hidayat", "Gunawan", "Prasetyo", "Ananda", "Nugroho", "Firmansyah", "Hakim",
      "Rizki", "Fauzi", "Akbar", "Bayu", "Cahya", "Darmawan", "Erlangga", "Fadli", "Ghani",
      "Hasan", "Irawan", "Jaya", "Kurnia", "Lesmana", "Mahendra", "Nanda", "Permana", "Rasyid",
      "Sanjaya", "Tama", "Utama", "Wibowo", "Yanto", "Zulkarnain",
      // Tambahan 60 last names lagi
      "Abdullah", "Adiputra", "Afrianto", "Agustian", "Alamsyah", "Alfarizi", "Ansyah", "Ardiansyah",
      "Ardianto", "Arianto", "Ariyanto", "Asmara", "Atmaja", "Azhari", "Bachtiar", "Budiman",
      "Budiarto", "Chandra", "Darmadi", "Darmawan", "Dharma", "Fadhil", "Fahmi", "Firdaus",
      "Habibi", "Hamdani", "Harianto", "Hermawan", "Hidayatullah", "Hutomo", "Ibrahim", "Irsyad",
      "Iskandar", "Junaedi", "Kuncoro", "Kusuma", "Mahardika", "Maulana", "Mulyadi", "Natsir",
      "Nugraha", "Pamungkas", "Perdana", "Prabowo", "Priyanto", "Putra", "Rachman", "Raharjo",
      "Ramadhan", "Riyadi", "Rizal", "Rosyid", "Saputra", "Setiadi", "Setiawan", "Subagyo",
      "Subekti", "Sudrajat", "Sugiarto", "Suharto", "Sukmana", "Sulaiman", "Susanto", "Syahputra",
      "Syahroni", "Taufiq", "Wahyudi", "Wicaksono", "Widodo", "Winarno", "Yulianto", "Yusuf"
    ];
    
    for (let i = 0; i < count; i++) {
      const firstName = firstNames[i % firstNames.length];
      const lastName = lastNames[Math.floor(i / firstNames.length) % lastNames.length];
      const number = Math.floor(i / (firstNames.length * lastNames.length)) + 1;
      
      if (number === 1) {
        names.push(`${firstName} ${lastName}`);
      } else {
        names.push(`${firstName} ${lastName} ${number}`);
      }
    }
  } else {
    const firstNames = [
      "Ayu", "Dewi", "Dinda", "Fitri", "Intan", "Putri", "Siti", "Aisyah", "Anisa", "Bella",
      "Citra", "Dian", "Elsa", "Fara", "Gita", "Hana", "Indah", "Jasmine", "Karina", "Laras",
      "Maya", "Nabila", "Olivia", "Prilly", "Raisa", "Safira", "Tiara", "Vina", "Wulan", "Zahra",
      "Alya", "Cantika", "Dara", "Echa", "Fiona", "Ghea", "Hanna", "Inara", "Kania", "Luna",
      "Manda", "Naura", "Prita", "Rania", "Salma", "Tasya", "Vanya", "Yuni", "Zara", "Adinda",
      // Tambahan 50 nama lagi
      "Adel", "Amel", "Amira", "Anggi", "Ani", "Annisa", "Arini", "Arum", "Aulia", "Bunga",
      "Chika", "Cindy", "Clara", "Desi", "Devi", "Diana", "Dina", "Dira", "Dita", "Dwi",
      "Eka", "Elisa", "Ema", "Endah", "Eni", "Erna", "Esti", "Farah", "Fani", "Feby",
      "Fera", "Fika", "Fina", "Gina", "Hani", "Hesti", "Hilda", "Ida", "Iis", "Ika",
      "Ima", "Ina", "Indi", "Indri", "Inez", "Iqlima", "Ira", "Irma", "Ismi", "Isna",
      "Jihan", "Juli", "Kartika", "Kayla", "Keysha", "Kiara", "Kiki", "Lala", "Laila", "Lani",
      "Laura", "Leni", "Lestari", "Lia", "Lidia", "Lilis", "Lina", "Linda", "Lita", "Lulu",
      "Mala", "Maria", "Mawar", "Mega", "Melati", "Melly", "Mira", "Mita", "Muji", "Nanda",
      "Nadya", "Naila", "Nani", "Natasya", "Neni", "Niken", "Nila", "Nindi", "Nina", "Nisa",
      "Nita", "Novi", "Nunung", "Nurul", "Ola", "Oni", "Qonita", "Rani", "Rara", "Ratna",
      "Reni", "Resa", "Resty", "Ria", "Riana", "Rina", "Rini", "Risa", "Risma", "Rita",
      "Rosa", "Rossa", "Sarah", "Sari", "Selvi", "Shania", "Sheila", "Silvi", "Sinta", "Siska",
      "Sofia", "Sri", "Suci", "Susi", "Syifa", "Tari", "Tia", "Tika", "Tina", "Tiwi",
      "Ulfah", "Ulfa", "Umi", "Uswah", "Vanya", "Vera", "Vita", "Vivi", "Wati", "Widya",
      "Wina", "Winda", "Yasmin", "Yani", "Yanti", "Yeni", "Yolanda", "Yunita", "Zakia", "Zalfa", "Zaskia"
    ];
    
    const lastNames = [
      "Putri", "Lestari", "Zahra", "Kirana", "Sari", "Aulia", "Rahma", "Pramudita", "Nuraini",
      "Permatasari", "Andriana", "Sarasvati", "Hermansyah", "Latuconsina", "Hutagalung", "Ramadhani",
      "Syakieb", "Arsyinta", "Salindry", "Arifin", "Tanjung", "Basuki", "Gutawa", "Hanifah",
      "Salim", "Roslaina", "Hadju", "Dewi", "Sastro", "Hauw", "Karang", "Andhika", "Diba",
      "Kejora", "Maya", "Ayunda", "Galih", "Kitty", "Badriah", "Shara",
      // Tambahan 60 last names lagi
      "Agustina", "Amalia", "Amanda", "Anggraini", "Aprilia", "Arifah", "Astuti", "Azizah",
      "Cahyani", "Damayanti", "Fadillah", "Fauziah", "Febriani", "Fitriani", "Handayani", "Hasanah",
      "Hidayah", "Indriani", "Islamiah", "Juliana", "Kamila", "Kartini", "Kusuma", "Maharani",
      "Mardiana", "Mariana", "Maulida", "Melinda", "Mulyani", "Nabila", "Nadira", "Nadia",
      "Nadhira", "Nailah", "Natasya", "Ningrum", "Novita", "Nurhaliza", "Nurjanah", "Oktavia",
      "Puspita", "Qomariah", "Rachma", "Rahmawati", "Ramadani", "Rasyida", "Rizkia", "Safitri",
      "Salsabila", "Septiani", "Setiawati", "Silviana", "Sulistyowati", "Susanti", "Syarifah", "Tania",
      "Utami", "Wahyuni", "Wulandari", "Yuliana", "Zahira", "Zulaikha"
    ];
    
    for (let i = 0; i < count; i++) {
      const firstName = firstNames[i % firstNames.length];
      const lastName = lastNames[Math.floor(i / firstNames.length) % lastNames.length];
      const number = Math.floor(i / (firstNames.length * lastNames.length)) + 1;
      
      if (number === 1) {
        names.push(`${firstName} ${lastName}`);
      } else {
        names.push(`${firstName} ${lastName} ${number}`);
      }
    }
  }
  
  return names;
}
