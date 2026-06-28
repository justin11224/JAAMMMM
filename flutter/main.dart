import 'package:flutter/material.dart';

void main() {
  runApp(const StCeciliaAlumniApp());
}

/// The main application wrapper with St. Cecilia's College (Cebu) Theme
class StCeciliaAlumniApp extends StatelessWidget {
  const StCeciliaAlumniApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: "St. Cecilia's College Alumni Portal",
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        primaryColor: const Color(0xFFDC2626), // SCC Primary Crimson Red
        scaffoldBackgroundColor: const Color(0xFFF8FAFC), // Off-white
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFFDC2626),
          primary: const Color(0xFFDC2626),
          secondary: const Color(0xFF1E293B), // Slate/Black
          tertiary: const Color(0xFFFBBF24), // Gold Accent
          background: const Color(0xFFF8FAFC),
        ),
        fontFamily: 'Roboto',
        cardTheme: CardTheme(
          color: Colors.white,
          elevation: 2,
          shadowColor: Colors.black.withOpacity(0.15),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: BorderSide(color: Colors.grey.shade100, width: 1),
          ),
        ),
        appBarTheme: const AppBarTheme(
          backgroundColor: Colors.white,
          foregroundColor: Color(0xFF1E293B),
          elevation: 0,
          centerTitle: false,
          titleTextStyle: TextStyle(
            fontSize: 16,
            fontWeight: FontWeight.bold,
            color: Color(0xFF1E293B),
          ),
        ),
      ),
      home: const AuthScreen(),
    );
  }
}

// ==========================================
// DOMAIN MODELS & DATA CONVERTERS
// ==========================================

class WorkExperience {
  String id;
  String role;
  String company;
  String duration;
  String description;

  WorkExperience({
    required this.id,
    required this.role,
    required this.company,
    required this.duration,
    this.description = '',
  });
}

class Education {
  String id;
  String degree;
  String school;
  String duration;

  Education({
    required this.id,
    required this.degree,
    required this.school,
    required this.duration,
  });
}

class AlumniUser {
  String id;
  String name;
  String email;
  String password;
  String role; // 'alumni' | 'admin' | 'registrar' | 'staff'
  String batch;
  String course;
  String location;
  String phone;
  String headline;
  String about;
  String avatarUrl;
  bool isVerified;
  List<WorkExperience> experience;
  List<Education> education;
  List<String> friends;
  List<String> sentRequests;
  List<String> receivedRequests;

  AlumniUser({
    required this.id,
    required this.name,
    required this.email,
    required this.password,
    required this.role,
    required this.batch,
    required this.course,
    required this.location,
    required this.phone,
    required this.headline,
    required this.about,
    required this.avatarUrl,
    required this.isVerified,
    required this.experience,
    required this.education,
    required this.friends,
    required this.sentRequests,
    required this.receivedRequests,
  });
}

class Announcement {
  String id;
  String title;
  String content;
  bool isImportant;
  String date;
  String author;
  bool isBookmarked;

  Announcement({
    required this.id,
    required this.title,
    required this.content,
    required this.isImportant,
    required this.date,
    required this.author,
    this.isBookmarked = false,
  });
}

class EventComment {
  String id;
  String userName;
  String userPic;
  String text;
  String timestamp;

  EventComment({
    required this.id,
    required this.userName,
    required this.userPic,
    required this.text,
    required this.timestamp,
  });
}

class AlumniEvent {
  String id;
  String title;
  String description;
  String date;
  String location;
  bool isVirtual;
  bool isImportant;
  List<String> likes; // user IDs
  List<EventComment> comments;
  Map<String, String> rsvps; // userId -> 'going' | 'maybe' | 'not_going'

  AlumniEvent({
    required this.id,
    required this.title,
    required this.description,
    required this.date,
    required this.location,
    required this.isVirtual,
    required this.isImportant,
    required this.likes,
    required this.comments,
    required this.rsvps,
  });
}

class JobOpportunity {
  String id;
  String title;
  String company;
  String location;
  String salary;
  String type; // 'Full-time' | 'Part-time' | 'Contract' | 'Remote'
  String description;
  String postedBy;
  String date;

  JobOpportunity({
    required this.id,
    required this.title,
    required this.company,
    required this.location,
    required this.salary,
    required this.type,
    required this.description,
    required this.postedBy,
    required this.date,
  });
}

class ChatMessage {
  String id;
  String senderId;
  String receiverId;
  String text;
  DateTime timestamp;

  ChatMessage({
    required this.id,
    required this.senderId,
    required this.receiverId,
    required this.text,
    required this.timestamp,
  });
}

// ==========================================
// CENTRAL STATIC STATE DATABASE (MUTABLE)
// ==========================================

class AppDatabase {
  static List<AlumniUser> users = [
    AlumniUser(
      id: "u-1",
      name: "Cidric Sanchez",
      email: "alumni@alumni.com",
      password: "alumni123",
      role: "alumni",
      batch: "2024",
      course: "Computer Science",
      location: "Minglanilla, Cebu",
      phone: "+63 912 345 6789",
      headline: "Flutter & React Developer | Tech Enthusiast",
      about: "Proud alumnus of St. Cecilia's College Cebu. Building cross-platform modern systems.",
      avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
      isVerified: true,
      experience: [
        WorkExperience(id: "exp-1", role: "Software Engineer", company: "Cebu Tech Hub", duration: "2024 - Present", description: "Developing mobile apps using Flutter.")
      ],
      education: [
        Education(id: "edu-1", degree: "B.S. Computer Science", school: "St. Cecilia's College - Cebu", duration: "2020 - 2024")
      ],
      friends: ["u-2"],
      sentRequests: [],
      receivedRequests: ["u-3"],
    ),
    AlumniUser(
      id: "u-2",
      name: "Bruce Sterling",
      email: "bruce@stcecilia.com",
      password: "password123",
      role: "alumni",
      batch: "2018",
      course: "Information Technology",
      location: "Cebu City, Philippines",
      phone: "+63 945 111 2222",
      headline: "Mobile Architect at TechVanguard",
      about: "Specializing in native-like Flutter experiences and backend high-performance microservices.",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      isVerified: true,
      experience: [
        WorkExperience(id: "exp-2", role: "Lead Dev", company: "TechVanguard", duration: "2018 - Present")
      ],
      education: [
        Education(id: "edu-2", degree: "B.S. Information Technology", school: "St. Cecilia's College", duration: "2014 - 2018")
      ],
      friends: ["u-1"],
      sentRequests: [],
      receivedRequests: [],
    ),
    AlumniUser(
      id: "u-3",
      name: "Diana Ross",
      email: "registrar@stcecilia.com",
      password: "registrar123",
      role: "registrar",
      batch: "2010",
      course: "Business Administration",
      location: "Minglanilla, Cebu",
      phone: "+63 918 888 9999",
      headline: "Lead Registrar & Academic Records Head",
      about: "Coordinating college verifications and managing alumni databases with extreme security.",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
      isVerified: true,
      experience: [],
      education: [],
      friends: [],
      sentRequests: ["u-1"],
      receivedRequests: [],
    ),
    AlumniUser(
      id: "u-4",
      name: "Sister Cecilia",
      email: "admin@admin.com",
      password: "admin123",
      role: "admin",
      batch: "1999",
      course: "Education",
      location: "Poblacion Ward II, Minglanilla",
      phone: "+63 999 555 4444",
      headline: "SCC Central System Coordinator",
      about: "Ensuring academic distinction, Christian values, and community engagement for decades.",
      avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
      isVerified: true,
      experience: [],
      education: [],
      friends: [],
      sentRequests: [],
      receivedRequests: [],
    )
  ];

  static List<Announcement> announcements = [
    Announcement(
      id: "ann-1",
      title: "Grand Homecoming Reunion 2026",
      content: "We are thrilled to announce St. Cecilia's College Grand Homecoming on October 24, 2026. Join us for a beautiful evening celebrating 27 years of excellence, faith, and academic achievements. Special performances and recognition awards await!",
      isImportant: true,
      date: "June 28, 2026",
      author: "SCC Alumni Association Board",
    ),
    Announcement(
      id: "ann-2",
      title: "New IT Wing Extension Blessed & Opened",
      content: "The modern Computer Science and IT innovation wing has been officially inaugurated and blessed by the Local Archbishop. Alumni are welcome to visit our state-of-the-art incubation labs designed to sponsor local tech startups.",
      isImportant: false,
      date: "June 15, 2026",
      author: "College President Office",
    ),
    Announcement(
      id: "ann-3",
      title: "Alumni Scholarship Fund Drive Launched",
      content: "Help deserving students complete their education under our Lassallian-Cecilian solidarity program. Your regular contributions provide critical textbook and tuition coverage.",
      isImportant: true,
      date: "May 20, 2026",
      author: "Office of Student Affairs",
    ),
  ];

  static List<AlumniEvent> events = [
    AlumniEvent(
      id: "ev-1",
      title: "Cecilian Alumni Gala & Networking Dinner",
      description: "Connect with classmates, Cebuano industry leaders, and current academic staff over fine dining and live acoustic performances. Strictly business formal attire.",
      date: "October 24, 2026 • 6:00 PM",
      location: "SCC Main Campus Pavilion, Cebu",
      isVirtual: false,
      isImportant: true,
      likes: ["u-1", "u-2"],
      comments: [
        EventComment(id: "c-1", userName: "Bruce Sterling", userPic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80", text: "I am definitely bringing my batchmates here!", timestamp: "2 hours ago"),
      ],
      rsvps: {"u-1": "going", "u-2": "going"},
    ),
    AlumniEvent(
      id: "ev-2",
      title: "Tech Innovation Seminar: Web 3 & AI Integration",
      description: "Expert alumni speakers from Silicon Valley and Manila share strategies on navigating the AI-driven tech economy. Learn how to adapt your skills as Cecilians.",
      date: "August 12, 2026 • 2:00 PM",
      location: "Virtual (Zoom Conference Link)",
      isVirtual: true,
      isImportant: false,
      likes: ["u-2"],
      comments: [],
      rsvps: {"u-1": "maybe"},
    ),
  ];

  static List<JobOpportunity> jobs = [
    JobOpportunity(
      id: "job-1",
      title: "Senior Flutter / Mobile Developer",
      company: "St. Cecilia Technology Inc.",
      location: "Cebu City (Hybrid)",
      salary: "Php 75,000 - 110,000",
      type: "Remote",
      description: "We are seeking a senior mobile engineer to build beautiful cross-platform systems. Must be proficient with Dart, State Management (Riverpod/Bloc), and native platform channel integrations.",
      postedBy: "u-3",
      date: "June 27, 2026",
    ),
    JobOpportunity(
      id: "job-2",
      title: "IT Support Analyst & Network Administrator",
      company: "Cebu Global Systems",
      location: "Minglanilla, Cebu",
      salary: "Php 35,000 - 50,000",
      type: "Full-time",
      description: "Maintain network integrity, administer enterprise servers, and support internal business workstations in our southern offices.",
      postedBy: "u-4",
      date: "June 20, 2026",
    ),
    JobOpportunity(
      id: "job-3",
      title: "Lead Digital Marketing Executive",
      company: "Minglanilla Creative Group",
      location: "Cebu City (On-Site)",
      salary: "Php 40,000 - 55,000",
      type: "Part-time",
      description: "Manage content calendars, execute targeted search ads, and measure social engagement metrics for retail clients.",
      postedBy: "u-2",
      date: "June 18, 2026",
    )
  ];

  static List<ChatMessage> chatMessages = [
    ChatMessage(id: "m-1", senderId: "u-2", receiverId: "u-1", text: "Hey Cidric! Are you planning to go to the grand alumni gala on October?", timestamp: DateTime.now().subtract(const Duration(hours: 4))),
    ChatMessage(id: "m-2", senderId: "u-1", receiverId: "u-2", text: "Hey Bruce! Yes, I am definitely preparing to attend! Let's meet up there.", timestamp: DateTime.now().subtract(const Duration(hours: 3))),
    ChatMessage(id: "m-3", senderId: "u-2", receiverId: "u-1", text: "Awesome! Let's gather the rest of the 2024 Computer Science batch too.", timestamp: DateTime.now().subtract(const Duration(hours: 2))),
  ];
}

// ==========================================
// SCREEN 1: AUTHENTICATION SCREEN
// ==========================================

class AuthScreen extends StatefulWidget {
  const AuthScreen({super.key});

  @override
  State<AuthScreen> createState() => _AuthScreenState();
}

class _AuthScreenState extends State<AuthScreen> {
  final TextEditingController _emailController = TextEditingController(text: "alumni@alumni.com");
  final TextEditingController _passwordController = TextEditingController(text: "alumni123");
  
  // Registration Controllers
  final TextEditingController _regNameController = TextEditingController();
  final TextEditingController _regEmailController = TextEditingController();
  final TextEditingController _regPasswordController = TextEditingController();
  final TextEditingController _regPhoneController = TextEditingController();
  final TextEditingController _regLocationController = TextEditingController();
  final TextEditingController _regHeadlineController = TextEditingController();
  
  String _selectedRole = "alumni";
  String _selectedCourse = "Computer Science";
  String _selectedBatch = "2024";
  
  bool _isSignUp = false;
  bool _obscureText = true;

  final List<String> _courses = [
    "Computer Science",
    "Information Technology",
    "Information Systems",
    "Business Administration",
    "Education",
    "Criminology",
    "Hospitality Management"
  ];

  final List<String> _batches = List.generate(28, (index) => (2026 - index).toString());

  void _submit() {
    if (_isSignUp) {
      // Validate Registration
      final name = _regNameController.text.trim();
      final email = _regEmailController.text.trim();
      final password = _regPasswordController.text;
      final phone = _regPhoneController.text.trim();
      final location = _regLocationController.text.trim();
      final headline = _regHeadlineController.text.trim();

      if (name.isEmpty || email.isEmpty || password.isEmpty) {
        _showSnackBar("Please fill in Name, Email, and Password.");
        return;
      }

      // Check duplicate
      final exists = AppDatabase.users.any((u) => u.email.toLowerCase() == email.toLowerCase());
      if (exists) {
        _showSnackBar("An account with this email already exists.");
        return;
      }

      // Create User
      final newUser = AlumniUser(
        id: "u-${DateTime.now().millisecondsSinceEpoch}",
        name: name,
        email: email,
        password: password,
        role: _selectedRole,
        batch: _selectedBatch,
        course: _selectedCourse,
        location: location.isEmpty ? "Cebu, Philippines" : location,
        phone: phone.isEmpty ? "+63 900 000 0000" : phone,
        headline: headline.isEmpty ? "Proud Cecilian Alumnus" : headline,
        about: "Hello! I am excited to connect with the global St. Cecilia's College alumni network.",
        avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
        isVerified: _selectedRole == "admin" || _selectedRole == "registrar", // Admin accounts auto-verified
        experience: [],
        education: [
          Education(
            id: "edu-new",
            degree: "Bachelor of Science in $_selectedCourse",
            school: "St. Cecilia's College - Cebu",
            duration: "${int.parse(_selectedBatch) - 4} - $_selectedBatch",
          )
        ],
        friends: [],
        sentRequests: [],
        receivedRequests: [],
      );

      setState(() {
        AppDatabase.users.add(newUser);
        _isSignUp = false;
        _emailController.text = email;
        _passwordController.text = password;
      });

      _showSnackBar("Registration successful! Please login below.", isSuccess: true);
    } else {
      // Log In validation
      final email = _emailController.text.trim();
      final password = _passwordController.text;

      if (email.isEmpty || password.isEmpty) {
        _showSnackBar("Please enter your email and password.");
        return;
      }

      AlumniUser? matchedUser;
      for (var u in AppDatabase.users) {
        if (u.email.toLowerCase() == email.toLowerCase() && u.password == password) {
          matchedUser = u;
          break;
        }
      }

      if (matchedUser == null) {
        _showSnackBar("Invalid credentials. Try: alumni@alumni.com / alumni123 or admin@admin.com / admin123");
        return;
      }

      // Proceed to main application
      Navigator.pushReplacement(
        context,
        MaterialPageRoute(
          builder: (context) => MainPortalScreen(user: matchedUser!),
        ),
      );
    }
  }

  void _showSnackBar(String text, {bool isSuccess = false}) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(text),
        backgroundColor: isSuccess ? Colors.green : Colors.red,
        behavior: SnackBarBehavior.floating,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: SafeArea(
        child: Center(
          child: SingleChildScrollView(
            padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 20.0),
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 450),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  // School Red Circle Logo Icon
                  Center(
                    child: Container(
                      width: 80,
                      height: 80,
                      decoration: BoxDecoration(
                        color: const Color(0xFFDC2626), // SCC Red
                        shape: BoxShape.circle,
                        boxShadow: [
                          BoxShadow(
                            color: const Color(0xFFDC2626).withOpacity(0.25),
                            blurRadius: 15,
                            offset: const Offset(0, 8),
                          )
                        ],
                      ),
                      child: const Center(
                        child: Icon(
                          Icons.school,
                          size: 40,
                          color: Colors.white,
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(height: 24),
                  const Text(
                    "ST. CECILIA'S COLLEGE",
                    textAlign: TextAlign.center,
                    style: TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.w900,
                      letterSpacing: 0.5,
                      color: Color(0xFFDC2626),
                    ),
                  ),
                  const Text(
                    "ALUMNI PORTAL CEBU",
                    textAlign: TextAlign.center,
                    style: TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.bold,
                      letterSpacing: 1.5,
                      color: Color(0xFF1E293B),
                    ),
                  ),
                  const SizedBox(height: 8),
                  const Text(
                    "Reconnecting generations of Excellence, Faith & Service",
                    textAlign: TextAlign.center,
                    style: TextStyle(
                      fontSize: 11,
                      color: Colors.grey,
                    ),
                  ),
                  const SizedBox(height: 32),

                  // Tab switcher
                  Row(
                    children: [
                      Expanded(
                        child: GestureDetector(
                          onTap: () => setState(() => _isSignUp = false),
                          child: Container(
                            alignment: Alignment.center,
                            padding: const EdgeInsets.symmetric(vertical: 12),
                            decoration: BoxDecoration(
                              border: Border(
                                bottom: BorderSide(
                                  color: !_isSignUp ? const Color(0xFFDC2626) : Colors.grey.shade200,
                                  width: !_isSignUp ? 3 : 1,
                                ),
                              ),
                            ),
                            child: Text(
                              "SIGN IN",
                              style: TextStyle(
                                fontWeight: FontWeight.bold,
                                color: !_isSignUp ? const Color(0xFFDC2626) : Colors.grey,
                                fontSize: 13,
                              ),
                            ),
                          ),
                        ),
                      ),
                      Expanded(
                        child: GestureDetector(
                          onTap: () => setState(() => _isSignUp = true),
                          child: Container(
                            alignment: Alignment.center,
                            padding: const EdgeInsets.symmetric(vertical: 12),
                            decoration: BoxDecoration(
                              border: Border(
                                bottom: BorderSide(
                                  color: _isSignUp ? const Color(0xFFDC2626) : Colors.grey.shade200,
                                  width: _isSignUp ? 3 : 1,
                                ),
                              ),
                            ),
                            child: Text(
                              "REGISTER ALUMNI",
                              style: TextStyle(
                                fontWeight: FontWeight.bold,
                                color: _isSignUp ? const Color(0xFFDC2626) : Colors.grey,
                                fontSize: 13,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 24),

                  AnimatedSwitcher(
                    duration: const Duration(milliseconds: 250),
                    child: _isSignUp ? _buildRegistrationForm() : _buildLoginForm(),
                  ),

                  const SizedBox(height: 30),
                  // Security footer
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Icon(Icons.lock_outline, size: 12, color: Colors.grey.shade400),
                      const SizedBox(width: 6),
                      Text(
                        "CECILIAN VERIFIED DATABASE SYSTEM v2.1",
                        style: TextStyle(
                          fontSize: 9,
                          letterSpacing: 0.8,
                          color: Colors.grey.shade400,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildLoginForm() {
    return Column(
      key: const ValueKey("login_form"),
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        TextField(
          controller: _emailController,
          keyboardType: TextInputType.emailAddress,
          decoration: InputDecoration(
            labelText: "Institutional or Alumni Email",
            labelStyle: const TextStyle(fontSize: 13),
            prefixIcon: const Icon(Icons.email_outlined, color: Color(0xFFDC2626), size: 20),
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
            contentPadding: const EdgeInsets.symmetric(vertical: 14),
          ),
        ),
        const SizedBox(height: 16),
        TextField(
          controller: _passwordController,
          obscureText: _obscureText,
          decoration: InputDecoration(
            labelText: "Security Password",
            labelStyle: const TextStyle(fontSize: 13),
            prefixIcon: const Icon(Icons.lock_outline, color: Color(0xFFDC2626), size: 20),
            suffixIcon: IconButton(
              icon: Icon(_obscureText ? Icons.visibility_off : Icons.visibility, size: 20),
              onPressed: () => setState(() => _obscureText = !_obscureText),
            ),
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
            contentPadding: const EdgeInsets.symmetric(vertical: 14),
          ),
        ),
        const SizedBox(height: 24),
        ElevatedButton(
          onPressed: _submit,
          style: ElevatedButton.styleFrom(
            backgroundColor: const Color(0xFFDC2626),
            foregroundColor: Colors.white,
            padding: const EdgeInsets.symmetric(vertical: 15),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
          ),
          child: const Text(
            "SECURE SYSTEM SIGN IN",
            style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13, letterSpacing: 0.5),
          ),
        ),
        const SizedBox(height: 14),
        Text(
          "Demo Credentials: alumni@alumni.com / alumni123, admin@admin.com / admin123",
          textAlign: TextAlign.center,
          style: TextStyle(fontSize: 10, color: Colors.grey.shade500, fontStyle: FontStyle.italic),
        ),
      ],
    );
  }

  Widget _buildRegistrationForm() {
    return Column(
      key: const ValueKey("reg_form"),
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        TextField(
          controller: _regNameController,
          decoration: InputDecoration(
            labelText: "Full Name (e.g. Maria Santos)",
            labelStyle: const TextStyle(fontSize: 12),
            prefixIcon: const Icon(Icons.person_outline, color: Color(0xFFDC2626), size: 18),
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
            contentPadding: const EdgeInsets.symmetric(vertical: 12),
          ),
        ),
        const SizedBox(height: 12),
        TextField(
          controller: _regEmailController,
          keyboardType: TextInputType.emailAddress,
          decoration: InputDecoration(
            labelText: "Email Address",
            labelStyle: const TextStyle(fontSize: 12),
            prefixIcon: const Icon(Icons.email_outlined, color: Color(0xFFDC2626), size: 18),
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
            contentPadding: const EdgeInsets.symmetric(vertical: 12),
          ),
        ),
        const SizedBox(height: 12),
        TextField(
          controller: _regPasswordController,
          obscureText: true,
          decoration: InputDecoration(
            labelText: "Choose Password",
            labelStyle: const TextStyle(fontSize: 12),
            prefixIcon: const Icon(Icons.lock_outline, color: Color(0xFFDC2626), size: 18),
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
            contentPadding: const EdgeInsets.symmetric(vertical: 12),
          ),
        ),
        const SizedBox(height: 12),
        TextField(
          controller: _regPhoneController,
          keyboardType: TextInputType.phone,
          decoration: InputDecoration(
            labelText: "Active Phone Number",
            labelStyle: const TextStyle(fontSize: 12),
            prefixIcon: const Icon(Icons.phone_outlined, color: Color(0xFFDC2626), size: 18),
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
            contentPadding: const EdgeInsets.symmetric(vertical: 12),
          ),
        ),
        const SizedBox(height: 12),
        TextField(
          controller: _regLocationController,
          decoration: InputDecoration(
            labelText: "Location (e.g., Cebu, Philippines)",
            labelStyle: const TextStyle(fontSize: 12),
            prefixIcon: const Icon(Icons.map_outlined, color: Color(0xFFDC2626), size: 18),
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
            contentPadding: const EdgeInsets.symmetric(vertical: 12),
          ),
        ),
        const SizedBox(height: 12),
        TextField(
          controller: _regHeadlineController,
          decoration: InputDecoration(
            labelText: "Professional Headline (e.g., Senior iOS Dev)",
            labelStyle: const TextStyle(fontSize: 12),
            prefixIcon: const Icon(Icons.work_outline, color: Color(0xFFDC2626), size: 18),
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
            contentPadding: const EdgeInsets.symmetric(vertical: 12),
          ),
        ),
        const SizedBox(height: 14),
        
        Row(
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text("Graduation Course", style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.grey)),
                  const SizedBox(height: 4),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 10),
                    decoration: BoxDecoration(
                      border: Border.all(color: Colors.grey.shade300),
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: DropdownButtonHideUnderline(
                      child: DropdownButton<String>(
                        value: _selectedCourse,
                        isExpanded: true,
                        style: const TextStyle(fontSize: 11, color: Colors.black87),
                        onChanged: (val) {
                          if (val != null) setState(() => _selectedCourse = val);
                        },
                        items: _courses.map((c) => DropdownMenuItem(value: c, child: Text(c, overflow: TextOverflow.ellipsis))).toList(),
                      ),
                    ),
                  )
                ],
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text("Graduation Batch", style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.grey)),
                  const SizedBox(height: 4),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 10),
                    decoration: BoxDecoration(
                      border: Border.all(color: Colors.grey.shade300),
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: DropdownButtonHideUnderline(
                      child: DropdownButton<String>(
                        value: _selectedBatch,
                        isExpanded: true,
                        style: const TextStyle(fontSize: 11, color: Colors.black87),
                        onChanged: (val) {
                          if (val != null) setState(() => _selectedBatch = val);
                        },
                        items: _batches.map((b) => DropdownMenuItem(value: b, child: Text(b))).toList(),
                      ),
                    ),
                  )
                ],
              ),
            )
          ],
        ),
        const SizedBox(height: 12),
        Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text("Requested Role", style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.grey)),
            const SizedBox(height: 4),
            Row(
              children: [
                Radio<String>(
                  value: "alumni",
                  groupValue: _selectedRole,
                  activeColor: const Color(0xFFDC2626),
                  onChanged: (v) => setState(() => _selectedRole = v!),
                ),
                const Text("Alumni", style: TextStyle(fontSize: 12)),
                const SizedBox(width: 16),
                Radio<String>(
                  value: "registrar",
                  groupValue: _selectedRole,
                  activeColor: const Color(0xFFDC2626),
                  onChanged: (v) => setState(() => _selectedRole = v!),
                ),
                const Text("Registrar", style: TextStyle(fontSize: 12)),
                const SizedBox(width: 16),
                Radio<String>(
                  value: "admin",
                  groupValue: _selectedRole,
                  activeColor: const Color(0xFFDC2626),
                  onChanged: (v) => setState(() => _selectedRole = v!),
                ),
                const Text("Admin Portal", style: TextStyle(fontSize: 12)),
              ],
            )
          ],
        ),
        const SizedBox(height: 18),
        ElevatedButton(
          onPressed: _submit,
          style: ElevatedButton.styleFrom(
            backgroundColor: const Color(0xFFDC2626),
            foregroundColor: Colors.white,
            padding: const EdgeInsets.symmetric(vertical: 14),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
          ),
          child: const Text(
            "REGISTER VERIFIED PROFILE",
            style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
          ),
        ),
      ],
    );
  }
}

// ==========================================
// SCREEN 2: MAIN MULTI-TAB WORKSPACE
// ==========================================

class MainPortalScreen extends StatefulWidget {
  final AlumniUser user;
  const MainPortalScreen({super.key, required this.user});

  @override
  State<MainPortalScreen> createState() => _MainPortalScreenState();
}

class _MainPortalScreenState extends State<MainPortalScreen> {
  int _currentIndex = 0;
  late AlumniUser _currentUser;

  // Local updates triggers
  void _triggerStateRefresh() {
    setState(() {});
  }

  @override
  void initState() {
    super.initState();
    _currentUser = widget.user;
  }

  // Auto-reload user reference on state changes
  void _syncCurrentUser() {
    for (var u in AppDatabase.users) {
      if (u.id == _currentUser.id) {
        _currentUser = u;
        break;
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    _syncCurrentUser();
    
    // Determine admin/registrar privileges
    final bool hasAdminAccess = _currentUser.role == "admin" || _currentUser.role == "registrar";

    // Build tabs lists dynamically based on role
    final List<Widget> tabs = [
      FeedTab(currentUser: _currentUser, onRefresh: _triggerStateRefresh),
      EventsTab(currentUser: _currentUser, onRefresh: _triggerStateRefresh),
      JobsTab(currentUser: _currentUser, onRefresh: _triggerStateRefresh),
      NetworkingTab(currentUser: _currentUser, onRefresh: _triggerStateRefresh),
      ProfileTab(user: _currentUser, onRefresh: _triggerStateRefresh),
      if (hasAdminAccess)
        AdminPanelTab(currentUser: _currentUser, onRefresh: _triggerStateRefresh),
    ];

    return Scaffold(
      appBar: AppBar(
        title: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(5),
              decoration: const BoxDecoration(
                color: Color(0xFFDC2626),
                shape: BoxShape.circle,
              ),
              child: const Text(
                "SCC",
                style: TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.black),
              ),
            ),
            const SizedBox(width: 8),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text("St. Cecilia's College", style: TextStyle(fontSize: 13, fontWeight: FontWeight.extrabold)),
                Text(
                  "Batch ${_currentUser.batch} • ${_currentUser.course}",
                  style: const TextStyle(fontSize: 9, color: Colors.grey, fontWeight: FontWeight.normal),
                ),
              ],
            )
          ],
        ),
        actions: [
          IconButton(
            icon: const Icon(Icons.notifications_active_outlined, color: Color(0xFFDC2626)),
            tooltip: "Notifications",
            onPressed: () {
              _showNotificationHistory();
            },
          ),
          IconButton(
            icon: const Icon(Icons.logout, color: Colors.grey),
            tooltip: "Log out",
            onPressed: () {
              Navigator.pushReplacement(
                context,
                MaterialPageRoute(builder: (context) => const AuthScreen()),
              );
            },
          ),
        ],
      ),
      body: tabs[_currentIndex],
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: _currentIndex,
        onTap: (index) => setState(() => _currentIndex = index),
        selectedItemColor: const Color(0xFFDC2626),
        unselectedItemColor: Colors.grey.shade600,
        type: BottomNavigationBarType.fixed,
        selectedLabelStyle: const TextStyle(fontWeight: FontWeight.bold, fontSize: 10),
        unselectedLabelStyle: const TextStyle(fontSize: 9),
        items: [
          const BottomNavigationBarItem(
            icon: Icon(Icons.campaign_outlined),
            activeIcon: Icon(Icons.campaign),
            label: "Feed",
          ),
          const BottomNavigationBarItem(
            icon: Icon(Icons.calendar_today_outlined),
            activeIcon: Icon(Icons.calendar_today),
            label: "Events",
          ),
          const BottomNavigationBarItem(
            icon: Icon(Icons.work_outline),
            activeIcon: Icon(Icons.work),
            label: "Jobs",
          ),
          const BottomNavigationBarItem(
            icon: Icon(Icons.people_outline),
            activeIcon: Icon(Icons.people),
            label: "Network",
          ),
          const BottomNavigationBarItem(
            icon: Icon(Icons.person_outline),
            activeIcon: Icon(Icons.person),
            label: "Profile",
          ),
          if (hasAdminAccess)
            const BottomNavigationBarItem(
              icon: Icon(Icons.admin_panel_settings_outlined),
              activeIcon: Icon(Icons.admin_panel_settings),
              label: "Admin",
            ),
        ],
      ),
    );
  }

  void _showNotificationHistory() {
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.white,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (context) {
        return Container(
          padding: const EdgeInsets.all(20),
          height: 380,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.between,
                children: [
                  const Text("CAMPUS BROADCAST SYSTEM", style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13, letterSpacing: 0.8)),
                  IconButton(icon: const Icon(Icons.close), onPressed: () => Navigator.pop(context)),
                ],
              ),
              const Divider(),
              Expanded(
                child: ListView(
                  children: [
                    _buildNotificationTile("System Verification", "Your alumni profile has been successfully matched with registrar batch logs.", "Just now", Icons.verified, Colors.green),
                    _buildNotificationTile("Alumni Scholarship Drive", "New announcement circular published by Office of Student Affairs.", "2 hours ago", Icons.campaign, Colors.red),
                    _buildNotificationTile("Grand Homecoming 2026", "Event RSVPs are now actively monitored by Cecilian Coordinator.", "1 day ago", Icons.event, Colors.amber),
                  ],
                ),
              )
            ],
          ),
        );
      },
    );
  }

  Widget _buildNotificationTile(String title, String body, String time, IconData icon, Color color) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.grey.shade50,
        borderRadius: BorderRadius.circular(10),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          CircleAvatar(
            backgroundColor: color.withOpacity(0.1),
            child: Icon(icon, color: color, size: 20),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.between,
                  children: [
                    Text(title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 12)),
                    Text(time, style: TextStyle(color: Colors.grey.shade500, fontSize: 9)),
                  ],
                ),
                const SizedBox(height: 4),
                Text(body, style: TextStyle(color: Colors.grey.shade600, fontSize: 11, height: 1.3)),
              ],
            ),
          )
        ],
      ),
    );
  }
}

// ==========================================
// TAB 1: FEED TAB (ANNOUNCEMENTS)
// ==========================================

class FeedTab extends StatefulWidget {
  final AlumniUser currentUser;
  final VoidCallback onRefresh;

  const FeedTab({super.key, required this.currentUser, required this.onRefresh});

  @override
  State<FeedTab> createState() => _FeedTabState();
}

class _FeedTabState extends State<FeedTab> {
  bool _showImportantOnly = false;
  bool _showBookmarkedOnly = false;

  @override
  Widget build(BuildContext context) {
    // Apply Filters
    List<Announcement> list = AppDatabase.announcements;
    if (_showImportantOnly) {
      list = list.where((a) => a.isImportant).toList();
    }
    if (_showBookmarkedOnly) {
      list = list.where((a) => a.isBookmarked).toList();
    }

    return ListView(
      padding: const EdgeInsets.all(16.0),
      children: [
        // Premium Welcoming Banner
        Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              colors: [Color(0xFFDC2626), Color(0xFF1E293B)],
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            borderRadius: BorderRadius.circular(16),
            boxShadow: [
              BoxShadow(
                color: const Color(0xFFDC2626).withOpacity(0.15),
                blurRadius: 10,
                offset: const Offset(0, 4),
              )
            ],
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  const Icon(Icons.auto_awesome, color: Colors.amber, size: 20),
                  const SizedBox(width: 8),
                  Text(
                    "Welcome, ${widget.currentUser.name}!",
                    style: const TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
                  ),
                ],
              ),
              const SizedBox(height: 6),
              const Text(
                "Keep in touch with official college memos, schedule physical batch reunions, and browse southern Cebu referrals.",
                style: TextStyle(color: Colors.white70, fontSize: 11, height: 1.4),
              ),
            ],
          ),
        ),
        const SizedBox(height: 18),

        // Quick Filters bar
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            const Text(
              "OFFICIAL CIRCULARS",
              style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, letterSpacing: 0.8, color: Colors.grey),
            ),
            Row(
              children: [
                FilterChip(
                  label: const Text("Important", style: TextStyle(fontSize: 9)),
                  selected: _showImportantOnly,
                  activeColor: const Color(0xFFDC2626).withOpacity(0.1),
                  selectedColor: const Color(0xFFDC2626).withOpacity(0.1),
                  checkmarkColor: const Color(0xFFDC2626),
                  onSelected: (val) {
                    setState(() {
                      _showImportantOnly = val;
                    });
                  },
                ),
                const SizedBox(width: 6),
                FilterChip(
                  label: const Text("Bookmarks", style: TextStyle(fontSize: 9)),
                  selected: _showBookmarkedOnly,
                  activeColor: Colors.amber.withOpacity(0.1),
                  selectedColor: Colors.amber.withOpacity(0.1),
                  checkmarkColor: Colors.amber.shade700,
                  onSelected: (val) {
                    setState(() {
                      _showBookmarkedOnly = val;
                    });
                  },
                ),
              ],
            )
          ],
        ),
        const Divider(height: 12),

        if (list.isEmpty)
          Container(
            padding: const EdgeInsets.symmetric(vertical: 40),
            child: const Center(
              child: Text(
                "No announcements match selected filters.",
                style: TextStyle(color: Colors.grey, fontSize: 12),
              ),
            ),
          )
        else
          ...list.map((ann) => _buildAnnouncementCard(ann)),
      ],
    );
  }

  Widget _buildAnnouncementCard(Announcement ann) {
    return Card(
      margin: const EdgeInsets.only(bottom: 14),
      child: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.between,
              children: [
                Row(
                  children: [
                    if (ann.isImportant)
                      Container(
                        margin: const EdgeInsets.only(right: 8),
                        padding: const EdgeInsets.symmetric(horizontal: 6, py: 3),
                        decoration: BoxDecoration(
                          color: Colors.red.shade50,
                          borderRadius: BorderRadius.circular(4),
                          border: Border.all(color: Colors.red.shade100),
                        ),
                        child: const Row(
                          children: [
                            Icon(Icons.warning, color: Color(0xFFDC2626), size: 10),
                            SizedBox(width: 3),
                            Text("URGENT BROADCAST", style: TextStyle(color: Color(0xFFDC2626), fontSize: 8, fontWeight: FontWeight.bold)),
                          ],
                        ),
                      )
                    else
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 6, py: 3),
                        decoration: BoxDecoration(
                          color: Colors.indigo.shade50,
                          borderRadius: BorderRadius.circular(4),
                        ),
                        child: const Text("OFFICIAL ANNOUNCEMENT", style: TextStyle(color: Colors.indigo, fontSize: 8, fontWeight: FontWeight.bold)),
                      ),
                  ],
                ),
                Row(
                  children: [
                    Text(
                      ann.date,
                      style: TextStyle(color: Colors.grey.shade500, fontSize: 10),
                    ),
                    const SizedBox(width: 8),
                    IconButton(
                      icon: Icon(
                        ann.isBookmarked ? Icons.bookmark : Icons.bookmark_border,
                        color: ann.isBookmarked ? Colors.amber.shade700 : Colors.grey,
                        size: 18,
                      ),
                      padding: EdgeInsets.zero,
                      constraints: const BoxConstraints(),
                      onPressed: () {
                        setState(() {
                          ann.isBookmarked = !ann.isBookmarked;
                        });
                        widget.onRefresh();
                      },
                    )
                  ],
                )
              ],
            ),
            const SizedBox(height: 12),
            Text(
              ann.title,
              style: const TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Color(0xFF1E293B)),
            ),
            const SizedBox(height: 8),
            Text(
              ann.content,
              style: TextStyle(fontSize: 12, color: Colors.grey.shade700, height: 1.4),
            ),
            const Divider(height: 24),
            Row(
              children: [
                const CircleAvatar(
                  radius: 10,
                  backgroundColor: Color(0xFFDC2626),
                  child: Icon(Icons.school, size: 10, color: Colors.white),
                ),
                const SizedBox(width: 8),
                Text(
                  ann.author,
                  style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: Colors.black87),
                ),
                const Spacer(),
                const Text("Signed Official", style: TextStyle(fontSize: 9, color: Colors.grey, fontStyle: FontStyle.italic)),
              ],
            )
          ],
        ),
      ),
    );
  }
}

// ==========================================
// TAB 2: EVENTS TAB
// ==========================================

class EventsTab extends StatefulWidget {
  final AlumniUser currentUser;
  final VoidCallback onRefresh;

  const EventsTab({super.key, required this.currentUser, required this.onRefresh});

  @override
  State<EventsTab> createState() => _EventsTabState();
}

class _EventsTabState extends State<EventsTab> {
  String _categoryFilter = "All"; // "All" | "Virtual" | "Physical"
  final TextEditingController _commentController = TextEditingController();

  @override
  Widget build(BuildContext context) {
    List<AlumniEvent> list = AppDatabase.events;
    if (_categoryFilter == "Virtual") {
      list = list.where((e) => e.isVirtual).toList();
    } else if (_categoryFilter == "Physical") {
      list = list.where((e) => !e.isVirtual).toList();
    }

    return ListView(
      padding: const EdgeInsets.all(16.0),
      children: [
        // Categories Filter Buttons
        Row(
          children: [
            _buildCategoryChip("All"),
            const SizedBox(width: 8),
            _buildCategoryChip("Virtual"),
            const SizedBox(width: 8),
            _buildCategoryChip("Physical"),
          ],
        ),
        const SizedBox(height: 16),

        if (list.isEmpty)
          const Padding(
            padding: EdgeInsets.symmetric(vertical: 40),
            child: Center(child: Text("No events found in this category.", style: TextStyle(color: Colors.grey))),
          )
        else
          ...list.map((ev) => _buildEventCard(ev)),
      ],
    );
  }

  Widget _buildCategoryChip(String label) {
    final isSelected = _categoryFilter == label;
    return ChoiceChip(
      label: Text(label, style: TextStyle(fontSize: 11, fontWeight: isSelected ? FontWeight.bold : FontWeight.normal)),
      selected: isSelected,
      selectedColor: const Color(0xFFDC2626),
      textColor: isSelected ? Colors.white : Colors.black87,
      onSelected: (val) {
        if (val) {
          setState(() {
            _categoryFilter = label;
          });
        }
      },
    );
  }

  Widget _buildEventCard(AlumniEvent ev) {
    final myRsvp = ev.rsvps[widget.currentUser.id];
    final hasLiked = ev.likes.contains(widget.currentUser.id);

    return Card(
      margin: const EdgeInsets.only(bottom: 16),
      child: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.between,
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, py: 4),
                  decoration: BoxDecoration(
                    color: ev.isVirtual ? Colors.teal.shade50 : const Color(0xFFDC2626).withOpacity(0.08),
                    borderRadius: BorderRadius.circular(6),
                  ),
                  child: Text(
                    ev.isVirtual ? "💻 VIRTUAL WEBINAR" : "📍 PHYSICAL REUNION",
                    style: TextStyle(
                      color: ev.isVirtual ? Colors.teal : const Color(0xFFDC2626),
                      fontWeight: FontWeight.bold,
                      fontSize: 9,
                    ),
                  ),
                ),
                Icon(ev.isVirtual ? Icons.videocam_outlined : Icons.map_outlined, color: Colors.grey.shade400, size: 20),
              ],
            ),
            const SizedBox(height: 12),
            Text(
              ev.title,
              style: const TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Color(0xFF1E293B)),
            ),
            const SizedBox(height: 6),
            Text(
              ev.description,
              style: TextStyle(fontSize: 11.5, color: Colors.grey.shade600, height: 1.4),
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                const Icon(Icons.access_time_outlined, size: 14, color: Colors.grey),
                const SizedBox(width: 6),
                Text(ev.date, style: const TextStyle(fontSize: 10.5, fontWeight: FontWeight.w600, color: Colors.black87)),
              ],
            ),
            const SizedBox(height: 4),
            Row(
              children: [
                const Icon(Icons.location_on_outlined, size: 14, color: Colors.grey),
                const SizedBox(width: 6),
                Expanded(
                  child: Text(ev.location, style: const TextStyle(fontSize: 10.5, color: Colors.black54), overflow: TextOverflow.ellipsis),
                ),
              ],
            ),
            const Divider(height: 24),
            
            // Interaction Row (Like & Comment stats)
            Row(
              children: [
                GestureDetector(
                  onTap: () {
                    setState(() {
                      if (hasLiked) {
                        ev.likes.remove(widget.currentUser.id);
                      } else {
                        ev.likes.add(widget.currentUser.id);
                      }
                    });
                    widget.onRefresh();
                  },
                  child: Row(
                    children: [
                      Icon(hasLiked ? Icons.favorite : Icons.favorite_border, color: hasLiked ? Colors.red : Colors.grey, size: 18),
                      const SizedBox(width: 4),
                      Text("${ev.likes.length} Likes", style: const TextStyle(fontSize: 11, color: Colors.grey)),
                    ],
                  ),
                ),
                const SizedBox(width: 16),
                GestureDetector(
                  onTap: () => _showCommentsModal(ev),
                  child: Row(
                    children: [
                      const Icon(Icons.comment_outlined, color: Colors.grey, size: 18),
                      const SizedBox(width: 4),
                      Text("${ev.comments.length} Comments", style: const TextStyle(fontSize: 11, color: Colors.grey)),
                    ],
                  ),
                ),
                const Spacer(),
                Text(
                  myRsvp != null ? "Your RSVP: ${myRsvp.toUpperCase()}" : "Pending Reply",
                  style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: myRsvp == "going" ? Colors.green : Colors.amber.shade700),
                )
              ],
            ),
            const SizedBox(height: 14),

            // RSVP Selection Buttons
            Row(
              children: [
                Expanded(
                  child: _buildRsvpButton(ev, "going", "Going", Colors.green, myRsvp == "going"),
                ),
                const SizedBox(width: 6),
                Expanded(
                  child: _buildRsvpButton(ev, "maybe", "Maybe", Colors.blueGrey, myRsvp == "maybe"),
                ),
                const SizedBox(width: 6),
                Expanded(
                  child: _buildRsvpButton(ev, "not_going", "Decline", Colors.red.shade800, myRsvp == "not_going"),
                ),
              ],
            )
          ],
        ),
      ),
    );
  }

  Widget _buildRsvpButton(AlumniEvent ev, String value, String label, Color color, bool isActive) {
    return InkWell(
      onTap: () {
        setState(() {
          ev.rsvps[widget.currentUser.id] = value;
        });
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text("RSVP updated for '${ev.title}': $label"),
            backgroundColor: color,
            duration: const Duration(seconds: 1),
          ),
        );
        widget.onRefresh();
      },
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 8),
        decoration: BoxDecoration(
          color: isActive ? color : Colors.grey.shade100,
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: isActive ? color : Colors.grey.shade300),
        ),
        alignment: Alignment.center,
        child: Text(
          label,
          style: TextStyle(
            fontSize: 10.5,
            fontWeight: FontWeight.bold,
            color: isActive ? Colors.white : Colors.black87,
          ),
        ),
      ),
    );
  }

  void _showCommentsModal(AlumniEvent ev) {
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.white,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (context) {
        return StatefulBuilder(
          builder: (context, setModalState) {
            return Container(
              padding: EdgeInsets.only(
                top: 20,
                left: 20,
                right: 20,
                bottom: MediaQuery.of(context).viewInsets.bottom + 20,
              ),
              height: 450,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.between,
                    children: [
                      Text("Comments (${ev.comments.length})", style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                      IconButton(icon: const Icon(Icons.close), onPressed: () => Navigator.pop(context)),
                    ],
                  ),
                  const Divider(),
                  Expanded(
                    child: ev.comments.isEmpty
                        ? const Center(child: Text("No comments yet. Write the first response!", style: TextStyle(fontSize: 11, color: Colors.grey)))
                        : ListView.builder(
                            itemCount: ev.comments.length,
                            itemBuilder: (context, idx) {
                              final c = ev.comments[idx];
                              return ListTile(
                                leading: CircleAvatar(backgroundImage: NetworkImage(c.userPic), radius: 16),
                                title: Text(c.userName, style: const TextStyle(fontSize: 11.5, fontWeight: FontWeight.bold)),
                                subtitle: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    const SizedBox(height: 3),
                                    Text(c.text, style: const TextStyle(fontSize: 11, color: Colors.black87)),
                                    const SizedBox(height: 2),
                                    Text(c.timestamp, style: const TextStyle(fontSize: 8, color: Colors.grey)),
                                  ],
                                ),
                              );
                            },
                          ),
                  ),
                  const Divider(),
                  Row(
                    children: [
                      Expanded(
                        child: TextField(
                          controller: _commentController,
                          style: const TextStyle(fontSize: 12),
                          decoration: InputDecoration(
                            hintText: "Add your Cecilian response...",
                            border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
                            contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                          ),
                        ),
                      ),
                      const SizedBox(width: 8),
                      IconButton(
                        icon: const Icon(Icons.send, color: Color(0xFFDC2626)),
                        onPressed: () {
                          final text = _commentController.text.trim();
                          if (text.isEmpty) return;

                          final newComment = EventComment(
                            id: "com-${DateTime.now().millisecondsSinceEpoch}",
                            userName: widget.currentUser.name,
                            userPic: widget.currentUser.avatarUrl,
                            text: text,
                            timestamp: "Just now",
                          );

                          setState(() {
                            ev.comments.add(newComment);
                          });
                          setModalState(() {});
                          _commentController.clear();
                          widget.onRefresh();
                        },
                      )
                    ],
                  )
                ],
              ),
            );
          },
        );
      },
    );
  }
}

// ==========================================
// TAB 3: JOBS TAB
// ==========================================

class JobsTab extends StatefulWidget {
  final AlumniUser currentUser;
  final VoidCallback onRefresh;

  const JobsTab({super.key, required this.currentUser, required this.onRefresh});

  @override
  State<JobsTab> createState() => _JobsTabState();
}

class _JobsTabState extends State<JobsTab> {
  String _searchQuery = "";
  String _selectedType = "All"; // "All" | "Full-time" | "Part-time" | "Remote"

  final TextEditingController _searchController = TextEditingController();

  @override
  Widget build(BuildContext context) {
    List<JobOpportunity> filtered = AppDatabase.jobs;

    if (_searchQuery.isNotEmpty) {
      filtered = filtered
          .where((j) => j.title.toLowerCase().contains(_searchQuery.toLowerCase()) || j.company.toLowerCase().contains(_searchQuery.toLowerCase()))
          .toList();
    }

    if (_selectedType != "All") {
      filtered = filtered.where((j) => j.type == _selectedType).toList();
    }

    return Column(
      children: [
        // Search and Filter Header Bar
        Container(
          color: Colors.white,
          padding: const EdgeInsets.all(12),
          child: Column(
            children: [
              TextField(
                controller: _searchController,
                style: const TextStyle(fontSize: 12),
                decoration: InputDecoration(
                  hintText: "Search role or Cebu firm...",
                  prefixIcon: const Icon(Icons.search, color: Color(0xFFDC2626), size: 20),
                  suffixIcon: _searchQuery.isNotEmpty
                      ? IconButton(
                          icon: const Icon(Icons.clear, size: 18),
                          onPressed: () {
                            _searchController.clear();
                            setState(() => _searchQuery = "");
                          },
                        )
                      : null,
                  border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
                  contentPadding: const EdgeInsets.symmetric(vertical: 0),
                ),
                onChanged: (val) {
                  setState(() {
                    _searchQuery = val.trim();
                  });
                },
              ),
              const SizedBox(height: 8),
              SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                child: Row(
                  children: ["All", "Full-time", "Part-time", "Remote"].map((t) {
                    final isSel = _selectedType == t;
                    return Padding(
                      padding: const EdgeInsets.only(right: 6.0),
                      child: ChoiceChip(
                        label: Text(t, style: const TextStyle(fontSize: 10)),
                        selected: isSel,
                        selectedColor: const Color(0xFFDC2626).withOpacity(0.12),
                        checkmarkColor: const Color(0xFFDC2626),
                        onSelected: (val) {
                          if (val) setState(() => _selectedType = t);
                        },
                      ),
                    );
                  }).toList(),
                ),
              )
            ],
          ),
        ),
        const Divider(height: 1),

        Expanded(
          child: filtered.isEmpty
              ? const Center(child: Text("No jobs found matching your criteria.", style: TextStyle(color: Colors.grey, fontSize: 12)))
              : ListView.builder(
                  padding: const EdgeInsets.all(14.0),
                  itemCount: filtered.length,
                  itemBuilder: (context, index) {
                    final job = filtered[index];
                    return _buildJobCard(job);
                  },
                ),
        )
      ],
    );
  }

  Widget _buildJobCard(JobOpportunity job) {
    return Card(
      margin: const EdgeInsets.only(bottom: 14),
      child: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.between,
              children: [
                Expanded(
                  child: Text(
                    job.company,
                    style: const TextStyle(color: Colors.grey, fontWeight: FontWeight.bold, fontSize: 11),
                  ),
                ),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, py: 3),
                  decoration: BoxDecoration(color: Colors.green.shade50, borderRadius: BorderRadius.circular(4)),
                  child: Text(
                    job.salary,
                    style: const TextStyle(color: Colors.green, fontSize: 9, fontWeight: FontWeight.bold),
                  ),
                )
              ],
            ),
            const SizedBox(height: 6),
            Text(
              job.title,
              style: const TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Color(0xFF1E293B)),
            ),
            const SizedBox(height: 6),
            Row(
              children: [
                const Icon(Icons.location_on, size: 13, color: Colors.grey),
                const SizedBox(width: 4),
                Text(job.location, style: const TextStyle(fontSize: 11, color: Colors.grey)),
                const SizedBox(width: 12),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 5, py: 1.5),
                  decoration: BoxDecoration(color: Colors.amber.shade50, borderRadius: BorderRadius.circular(4)),
                  child: Text(job.type, style: TextStyle(color: Colors.amber.shade900, fontSize: 8.5, fontWeight: FontWeight.bold)),
                ),
              ],
            ),
            const Divider(height: 20),
            Text(
              job.description,
              maxLines: 4,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(fontSize: 11.5, color: Colors.grey.shade700, height: 1.4),
            ),
            const SizedBox(height: 14),
            SizedBox(
              width: double.infinity,
              child: OutlinedButton(
                onPressed: () {
                  _showApplySheet(job);
                },
                style: OutlinedButton.styleFrom(
                  foregroundColor: const Color(0xFFDC2626),
                  side: const BorderSide(color: Color(0xFFDC2626)),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                ),
                child: const Text("APPLY FOR REFERRAL", style: TextStyle(fontWeight: FontWeight.bold, fontSize: 10.5)),
              ),
            )
          ],
        ),
      ),
    );
  }

  void _showApplySheet(JobOpportunity job) {
    final TextEditingController coverController = TextEditingController();
    bool isResumeAttached = false;

    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.white,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (context) {
        return StatefulBuilder(
          builder: (context, setModalState) {
            return Container(
              padding: EdgeInsets.only(
                top: 20,
                left: 20,
                right: 20,
                bottom: MediaQuery.of(context).viewInsets.bottom + 20,
              ),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    "Apply to ${job.company}",
                    style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14, color: Color(0xFF1E293B)),
                  ),
                  Text(
                    "Position: ${job.title}",
                    style: const TextStyle(fontSize: 11, color: Colors.grey),
                  ),
                  const Divider(height: 20),
                  
                  // Mock resume picker
                  const Text("CV / Professional Resume", style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.black54)),
                  const SizedBox(height: 6),
                  InkWell(
                    onTap: () {
                      setModalState(() {
                        isResumeAttached = true;
                      });
                    },
                    child: Container(
                      padding: const EdgeInsets.all(14),
                      decoration: BoxDecoration(
                        color: isResumeAttached ? Colors.green.shade50 : Colors.grey.shade50,
                        borderRadius: BorderRadius.circular(10),
                        border: Border.all(color: isResumeAttached ? Colors.green.shade200 : Colors.grey.shade300, style: BorderStyle.solid),
                      ),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Icon(
                            isResumeAttached ? Icons.check_circle : Icons.upload_file,
                            color: isResumeAttached ? Colors.green : const Color(0xFFDC2626),
                          ),
                          const SizedBox(width: 8),
                          Text(
                            isResumeAttached ? "Resume-Cecilian-Records.pdf attached!" : "Attach CV from local Storage (Mock)",
                            style: TextStyle(
                              fontSize: 11,
                              fontWeight: FontWeight.bold,
                              color: isResumeAttached ? Colors.green : Colors.black87,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(height: 16),

                  // Cover letter
                  const Text("Brief Cover Letter / Message", style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.black54)),
                  const SizedBox(height: 6),
                  TextField(
                    controller: coverController,
                    maxLines: 3,
                    style: const TextStyle(fontSize: 11.5),
                    decoration: InputDecoration(
                      hintText: "Tell them why you are a great fit...",
                      border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
                    ),
                  ),
                  const SizedBox(height: 20),

                  ElevatedButton(
                    onPressed: () {
                      if (!isResumeAttached) {
                        ScaffoldMessenger.of(context).showSnackBar(
                          const SnackBar(content: Text("Please select a resume file first"), backgroundColor: Colors.red),
                        );
                        return;
                      }
                      Navigator.pop(context);
                      ScaffoldMessenger.of(context).showSnackBar(
                        SnackBar(
                          content: Text("Application successfully forwarded to ${job.company}! Recruiter will review your verified Cecilian records."),
                          backgroundColor: Colors.green,
                        ),
                      );
                    },
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFFDC2626),
                      foregroundColor: Colors.white,
                      minimumSize: const Size(double.infinity, 44),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                    ),
                    child: const Text("FORWARD VERIFIED PROFILE", style: TextStyle(fontWeight: FontWeight.bold, fontSize: 11)),
                  )
                ],
              ),
            );
          },
        );
      },
    );
  }
}

// ==========================================
// TAB 4: NETWORKING TAB
// ==========================================

class NetworkingTab extends StatefulWidget {
  final AlumniUser currentUser;
  final VoidCallback onRefresh;

  const NetworkingTab({super.key, required this.currentUser, required this.onRefresh});

  @override
  State<NetworkingTab> createState() => _NetworkingTabState();
}

class _NetworkingTabState extends State<NetworkingTab> {
  String _searchQuery = "";
  final TextEditingController _searchController = TextEditingController();

  @override
  Widget build(BuildContext context) {
    // Filter peers (do not display current logged in user)
    List<AlumniUser> peers = AppDatabase.users.where((u) => u.id != widget.currentUser.id).toList();

    if (_searchQuery.isNotEmpty) {
      peers = peers.where((p) {
        return p.name.toLowerCase().contains(_searchQuery.toLowerCase()) ||
            p.course.toLowerCase().contains(_searchQuery.toLowerCase()) ||
            p.batch.contains(_searchQuery);
      }).toList();
    }

    return Column(
      children: [
        // Search Header Bar
        Container(
          color: Colors.white,
          padding: const EdgeInsets.all(12),
          child: TextField(
            controller: _searchController,
            style: const TextStyle(fontSize: 12),
            decoration: InputDecoration(
              hintText: "Search alumni by name, course, or batch...",
              prefixIcon: const Icon(Icons.people_alt_outlined, color: Color(0xFFDC2626), size: 20),
              border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
              contentPadding: const EdgeInsets.symmetric(vertical: 0),
            ),
            onChanged: (val) {
              setState(() {
                _searchQuery = val.trim();
              });
            },
          ),
        ),
        const Divider(height: 1),

        Expanded(
          child: peers.isEmpty
              ? const Center(child: Text("No classmates found.", style: TextStyle(color: Colors.grey, fontSize: 12)))
              : ListView.builder(
                  padding: const EdgeInsets.all(14.0),
                  itemCount: peers.length,
                  itemBuilder: (context, index) {
                    final p = peers[index];
                    return _buildAlumniCard(p);
                  },
                ),
        )
      ],
    );
  }

  Widget _buildAlumniCard(AlumniUser peer) {
    final bool isFriend = widget.currentUser.friends.contains(peer.id);
    final bool hasSent = widget.currentUser.sentRequests.contains(peer.id);
    final bool hasReceived = widget.currentUser.receivedRequests.contains(peer.id);

    return Card(
      margin: const EdgeInsets.only(bottom: 14),
      child: Padding(
        padding: const EdgeInsets.all(14.0),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            CircleAvatar(
              radius: 24,
              backgroundImage: NetworkImage(peer.avatarUrl),
            ),
            const SizedBox(width: 14),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Text(
                        peer.name,
                        style: const TextStyle(fontSize: 13, fontWeight: FontWeight.bold, color: Color(0xFF1E293B)),
                      ),
                      if (peer.isVerified) ...[
                        const SizedBox(width: 4),
                        const Icon(Icons.verified, size: 14, color: Color(0xFFDC2626)),
                      ]
                    ],
                  ),
                  const SizedBox(height: 2),
                  Text(
                    peer.headline,
                    style: TextStyle(fontSize: 11, color: Colors.grey.shade600),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    "Batch ${peer.batch} • ${peer.course}",
                    style: const TextStyle(fontSize: 10, color: Colors.grey, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 12),
                  
                  // Connection actions
                  Row(
                    children: [
                      Expanded(
                        child: _buildConnectionButton(peer, isFriend, hasSent, hasReceived),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: OutlinedButton.icon(
                          onPressed: () {
                            _openChatSheet(peer);
                          },
                          icon: const Icon(Icons.chat_bubble_outline, size: 11),
                          label: const Text("MESSAGE"),
                          style: OutlinedButton.styleFrom(
                            foregroundColor: Colors.black87,
                            side: BorderSide(color: Colors.grey.shade300),
                            textStyle: const TextStyle(fontSize: 9.5, fontWeight: FontWeight.bold),
                            padding: const EdgeInsets.symmetric(vertical: 6),
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(6)),
                          ),
                        ),
                      )
                    ],
                  )
                ],
              ),
            )
          ],
        ),
      ),
    );
  }

  Widget _buildConnectionButton(AlumniUser peer, bool isFriend, bool hasSent, bool hasReceived) {
    if (isFriend) {
      return ElevatedButton.icon(
        onPressed: () {
          // Remove connection (mock action)
          setState(() {
            widget.currentUser.friends.remove(peer.id);
            peer.friends.remove(widget.currentUser.id);
          });
          widget.onRefresh();
          ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text("Connection removed.")));
        },
        icon: const Icon(Icons.check, size: 11),
        label: const Text("CONNECTED"),
        style: ElevatedButton.styleFrom(
          backgroundColor: Colors.grey.shade100,
          foregroundColor: Colors.black87,
          elevation: 0,
          textStyle: const TextStyle(fontSize: 9.5, fontWeight: FontWeight.bold),
          padding: const EdgeInsets.symmetric(vertical: 6),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(6)),
        ),
      );
    }

    if (hasSent) {
      return ElevatedButton(
        onPressed: null,
        style: ElevatedButton.styleFrom(
          backgroundColor: Colors.grey.shade200,
          padding: const EdgeInsets.symmetric(vertical: 6),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(6)),
        ),
        child: const Text("REQUEST SENT", style: TextStyle(fontSize: 9.5, color: Colors.grey)),
      );
    }

    if (hasReceived) {
      return ElevatedButton.icon(
        onPressed: () {
          // Accept request
          setState(() {
            widget.currentUser.receivedRequests.remove(peer.id);
            peer.sentRequests.remove(widget.currentUser.id);
            widget.currentUser.friends.add(peer.id);
            peer.friends.add(widget.currentUser.id);
          });
          widget.onRefresh();
          ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text("You are now connected with ${peer.name}!")));
        },
        icon: const Icon(Icons.person_add, size: 11),
        label: const Text("ACCEPT"),
        style: ElevatedButton.styleFrom(
          backgroundColor: const Color(0xFFDC2626),
          foregroundColor: Colors.white,
          elevation: 0,
          textStyle: const TextStyle(fontSize: 9.5, fontWeight: FontWeight.bold),
          padding: const EdgeInsets.symmetric(vertical: 6),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(6)),
        ),
      );
    }

    return ElevatedButton.icon(
      onPressed: () {
        // Send request
        setState(() {
          widget.currentUser.sentRequests.add(peer.id);
          peer.receivedRequests.add(widget.currentUser.id);
        });
        widget.onRefresh();
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text("Connection request dispatched to ${peer.name}")));
      },
      icon: const Icon(Icons.person_add_alt_1, size: 11),
      label: const Text("CONNECT"),
      style: ElevatedButton.styleFrom(
        backgroundColor: const Color(0xFFDC2626),
        foregroundColor: Colors.white,
        elevation: 0,
        textStyle: const TextStyle(fontSize: 9.5, fontWeight: FontWeight.bold),
        padding: const EdgeInsets.symmetric(vertical: 6),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(6)),
      ),
    );
  }

  void _openChatSheet(AlumniUser peer) {
    final TextEditingController msgController = TextEditingController();

    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.white,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (context) {
        return StatefulBuilder(
          builder: (context, setModalState) {
            // Filter chat history
            final chatList = AppDatabase.chatMessages.where((m) {
              return (m.senderId == widget.currentUser.id && m.receiverId == peer.id) ||
                  (m.senderId == peer.id && m.receiverId == widget.currentUser.id);
            }).toList()
              ..sort((a, b) => a.timestamp.compareTo(b.timestamp));

            return Container(
              padding: EdgeInsets.only(
                top: 14,
                left: 14,
                right: 14,
                bottom: MediaQuery.of(context).viewInsets.bottom + 14,
              ),
              height: 480,
              child: Column(
                children: [
                  // Contact row
                  Row(
                    children: [
                      CircleAvatar(backgroundImage: NetworkImage(peer.avatarUrl), radius: 16),
                      const SizedBox(width: 8),
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(peer.name, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 12.5)),
                          Text(peer.headline, style: const TextStyle(color: Colors.grey, fontSize: 9.5)),
                        ],
                      ),
                      const Spacer(),
                      IconButton(icon: const Icon(Icons.close), onPressed: () => Navigator.pop(context)),
                    ],
                  ),
                  const Divider(),

                  // Messages list
                  Expanded(
                    child: chatList.isEmpty
                        ? const Center(child: Text("Start a secure conversation. Messages are encrypted.", style: TextStyle(fontSize: 10.5, color: Colors.grey)))
                        : ListView.builder(
                            itemCount: chatList.length,
                            itemBuilder: (context, idx) {
                              final msg = chatList[idx];
                              final isMe = msg.senderId == widget.currentUser.id;

                              return Align(
                                alignment: isMe ? Alignment.centerRight : Alignment.centerLeft,
                                child: Container(
                                  margin: const EdgeInsets.symmetric(vertical: 4),
                                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                                  decoration: BoxDecoration(
                                    color: isMe ? const Color(0xFFDC2626) : Colors.grey.shade100,
                                    borderRadius: BorderRadius.only(
                                      topLeft: const Radius.circular(12),
                                      topRight: const Radius.circular(12),
                                      bottomLeft: isMe ? const Radius.circular(12) : const Radius.circular(0),
                                      bottomRight: isMe ? const Radius.circular(0) : const Radius.circular(12),
                                    ),
                                  ),
                                  child: Text(
                                    msg.text,
                                    style: TextStyle(
                                      fontSize: 11.5,
                                      color: isMe ? Colors.white : Colors.black87,
                                    ),
                                  ),
                                ),
                              );
                            },
                          ),
                  ),

                  const Divider(),
                  // Input Bar
                  Row(
                    children: [
                      Expanded(
                        child: TextField(
                          controller: msgController,
                          style: const TextStyle(fontSize: 11.5),
                          decoration: InputDecoration(
                            hintText: "Type secure message...",
                            border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
                            contentPadding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
                          ),
                        ),
                      ),
                      const SizedBox(width: 6),
                      IconButton(
                        icon: const Icon(Icons.send, color: Color(0xFFDC2626)),
                        onPressed: () {
                          final text = msgController.text.trim();
                          if (text.isEmpty) return;

                          final myMsg = ChatMessage(
                            id: "msg-${DateTime.now().millisecondsSinceEpoch}",
                            senderId: widget.currentUser.id,
                            receiverId: peer.id,
                            text: text,
                            timestamp: DateTime.now(),
                          );

                          setState(() {
                            AppDatabase.chatMessages.add(myMsg);
                          });
                          setModalState(() {});
                          msgController.clear();

                          // Simulated Instant Reply engine based on keywords
                          Future.delayed(const Duration(milliseconds: 1200), () {
                            String replyText = "Hello! Nice connecting with a fellow Cecilian.";
                            final lowerText = text.toLowerCase();

                            if (lowerText.contains("job") || lowerText.contains("hiring") || lowerText.contains("career")) {
                              replyText = "Yes, there are some job referrals! Send over your resume details.";
                            } else if (lowerText.contains("homecoming") || lowerText.contains("reunion") || lowerText.contains("gala")) {
                              replyText = "I will definitely attend the Homecoming Gala on Oct 24! Let's meet at the main pavilion.";
                            } else if (lowerText.contains("how are you")) {
                              replyText = "Doing great! Active in Cebu's technology sector. How about you?";
                            }

                            final botMsg = ChatMessage(
                              id: "msg-bot-${DateTime.now().millisecondsSinceEpoch}",
                              senderId: peer.id,
                              receiverId: widget.currentUser.id,
                              text: replyText,
                              timestamp: DateTime.now(),
                            );

                            setState(() {
                              AppDatabase.chatMessages.add(botMsg);
                            });
                            // Refresh modal
                            setModalState(() {});
                            widget.onRefresh();
                          });
                        },
                      )
                    ],
                  )
                ],
              );
            };
          },
        );
      },
    );
  }
}

// ==========================================
// TAB 5: PROFILE TAB
// ==========================================

class ProfileTab extends StatefulWidget {
  final AlumniUser user;
  final VoidCallback onRefresh;

  const ProfileTab({super.key, required this.user, required this.onRefresh});

  @override
  State<ProfileTab> createState() => _ProfileTabState();
}

class _ProfileTabState extends State<ProfileTab> {
  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Detailed profile Header Card
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16.0),
              child: Column(
                children: [
                  Row(
                    children: [
                      CircleAvatar(
                        radius: 36,
                        backgroundImage: NetworkImage(widget.user.avatarUrl),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              children: [
                                Text(
                                  widget.user.name,
                                  style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                                ),
                                if (widget.user.isVerified) ...[
                                  const SizedBox(width: 4),
                                  const Icon(Icons.verified, size: 16, color: Color(0xFFDC2626)),
                                ]
                              ],
                            ),
                            Text(
                              widget.user.headline,
                              style: TextStyle(fontSize: 11.5, color: Colors.grey.shade600),
                            ),
                            const SizedBox(height: 4),
                            Text(
                              "Batch ${widget.user.batch} • ${widget.user.course}",
                              style: const TextStyle(fontSize: 10, color: Colors.grey, fontWeight: FontWeight.bold),
                            )
                          ],
                        ),
                      ),
                      IconButton(
                        icon: const Icon(Icons.edit_note, color: Color(0xFFDC2626)),
                        onPressed: () {
                          _showEditProfileDialog();
                        },
                      )
                    ],
                  ),
                  const Divider(height: 24),
                  
                  // Contact details
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceAround,
                    children: [
                      _buildContactMetric(Icons.phone_android, widget.user.phone),
                      _buildContactMetric(Icons.location_on_outlined, widget.user.location),
                    ],
                  )
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),

          // About section
          const Text("ABOUT ME", style: TextStyle(fontWeight: FontWeight.bold, fontSize: 11, letterSpacing: 0.8, color: Colors.grey)),
          const Divider(height: 12),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(14.0),
              child: Text(
                widget.user.about,
                style: const TextStyle(fontSize: 11.5, color: Colors.black87, height: 1.4),
              ),
            ),
          ),
          const SizedBox(height: 16),

          // Academic Timeline section
          const Text("ACADEMIC TIMELINE", style: TextStyle(fontWeight: FontWeight.bold, fontSize: 11, letterSpacing: 0.8, color: Colors.grey)),
          const Divider(height: 12),
          ...widget.user.education.map((edu) => Card(
                margin: const EdgeInsets.only(bottom: 10),
                child: ListTile(
                  leading: const CircleAvatar(backgroundColor: Color(0xFFDC2626), child: Icon(Icons.school, color: Colors.white, size: 18)),
                  title: Text(edu.school, style: const TextStyle(fontSize: 12.5, fontWeight: FontWeight.bold)),
                  subtitle: Text("${edu.degree}  (${edu.duration})", style: const TextStyle(fontSize: 11)),
                ),
              )),
          
          const SizedBox(height: 10),
          _buildAddTimelineButton("Education", () => _showAddEduDialog()),
          const SizedBox(height: 16),

          // Work Experience section
          const Text("WORK EXPERIENCE", style: TextStyle(fontWeight: FontWeight.bold, fontSize: 11, letterSpacing: 0.8, color: Colors.grey)),
          const Divider(height: 12),
          if (widget.user.experience.isEmpty)
            Card(
              child: Padding(
                padding: const EdgeInsets.all(14.0),
                child: Center(child: Text("No work milestones added yet.", style: TextStyle(fontSize: 11, color: Colors.grey.shade400))),
              ),
            )
          else
            ...widget.user.experience.map((exp) => Card(
                  margin: const EdgeInsets.only(bottom: 10),
                  child: ListTile(
                    leading: const CircleAvatar(backgroundColor: Colors.blueGrey, child: Icon(Icons.work, color: Colors.white, size: 16)),
                    title: Text(exp.role, style: const TextStyle(fontSize: 12.5, fontWeight: FontWeight.bold)),
                    subtitle: Text("${exp.company}  (${exp.duration})", style: const TextStyle(fontSize: 11)),
                  ),
                )),
          const SizedBox(height: 10),
          _buildAddTimelineButton("Work Experience", () => _showAddWorkDialog()),

          const SizedBox(height: 20),

          // Official verifications warning info
          Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: Colors.green.shade50,
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: Colors.green.shade200),
            ),
            child: Row(
              children: [
                const Icon(Icons.verified, color: Colors.green),
                const SizedBox(width: 10),
                Expanded(
                  child: Text(
                    widget.user.isVerified
                        ? "St. Cecilia Coordinator Verified Profile. Your account has been authenticated using official Cebu campus records."
                        : "Verification Pending. Your request is currently being reviewed by the St. Cecilia Registrar.",
                    style: TextStyle(fontSize: 11, color: widget.user.isVerified ? Colors.green : Colors.amber.shade900, height: 1.4),
                  ),
                )
              ],
            ),
          )
        ],
      ),
    );
  }

  Widget _buildContactMetric(IconData icon, String label) {
    return Row(
      children: [
        Icon(icon, size: 16, color: const Color(0xFFDC2626)),
        const SizedBox(width: 6),
        Text(label, style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.black54)),
      ],
    );
  }

  Widget _buildAddTimelineButton(String label, VoidCallback onTap) {
    return SizedBox(
      width: double.infinity,
      child: OutlinedButton.icon(
        onPressed: onTap,
        icon: const Icon(Icons.add, size: 14),
        label: Text("Add $label", style: const TextStyle(fontSize: 11)),
        style: OutlinedButton.styleFrom(
          foregroundColor: const Color(0xFFDC2626),
          side: const BorderSide(color: Color(0xFFDC2626)),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
        ),
      ),
    );
  }

  void _showEditProfileDialog() {
    final TextEditingController headCtrl = TextEditingController(text: widget.user.headline);
    final TextEditingController aboutCtrl = TextEditingController(text: widget.user.about);
    final TextEditingController phoneCtrl = TextEditingController(text: widget.user.phone);
    final TextEditingController locCtrl = TextEditingController(text: widget.user.location);

    showDialog(
      context: context,
      builder: (context) {
        return AlertDialog(
          title: const Text("Edit Cecilian Profile Details", style: TextStyle(fontSize: 13, fontWeight: FontWeight.bold)),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: headCtrl,
                  decoration: const InputDecoration(labelText: "Headline", labelStyle: TextStyle(fontSize: 11)),
                ),
                TextField(
                  controller: aboutCtrl,
                  maxLines: 2,
                  decoration: const InputDecoration(labelText: "About Me", labelStyle: TextStyle(fontSize: 11)),
                ),
                TextField(
                  controller: phoneCtrl,
                  decoration: const InputDecoration(labelText: "Phone No.", labelStyle: TextStyle(fontSize: 11)),
                ),
                TextField(
                  controller: locCtrl,
                  decoration: const InputDecoration(labelText: "Location", labelStyle: TextStyle(fontSize: 11)),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              child: const Text("Cancel"),
              onPressed: () => Navigator.pop(context),
            ),
            ElevatedButton(
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFFDC2626), foregroundColor: Colors.white),
              child: const Text("Save"),
              onPressed: () {
                setState(() {
                  widget.user.headline = headCtrl.text.trim();
                  widget.user.about = aboutCtrl.text.trim();
                  widget.user.phone = phoneCtrl.text.trim();
                  widget.user.location = locCtrl.text.trim();
                });
                Navigator.pop(context);
                widget.onRefresh();
              },
            )
          ],
        );
      },
    );
  }

  void _showAddEduDialog() {
    final TextEditingController degreeCtrl = TextEditingController();
    final TextEditingController schoolCtrl = TextEditingController();
    final TextEditingController durationCtrl = TextEditingController();

    showDialog(
      context: context,
      builder: (context) {
        return AlertDialog(
          title: const Text("Add Education Degree", style: TextStyle(fontSize: 13, fontWeight: FontWeight.bold)),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: schoolCtrl,
                decoration: const InputDecoration(labelText: "College / School", labelStyle: TextStyle(fontSize: 11)),
              ),
              TextField(
                controller: degreeCtrl,
                decoration: const InputDecoration(labelText: "Degree (e.g. M.S. CS)", labelStyle: TextStyle(fontSize: 11)),
              ),
              TextField(
                controller: durationCtrl,
                decoration: const InputDecoration(labelText: "Years (e.g. 2024 - 2026)", labelStyle: TextStyle(fontSize: 11)),
              ),
            ],
          ),
          actions: [
            TextButton(child: const Text("Cancel"), onPressed: () => Navigator.pop(context)),
            ElevatedButton(
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFFDC2626), foregroundColor: Colors.white),
              child: const Text("Add"),
              onPressed: () {
                if (schoolCtrl.text.isEmpty || degreeCtrl.text.isEmpty) return;
                setState(() {
                  widget.user.education.add(Education(
                    id: "edu-${DateTime.now().millisecondsSinceEpoch}",
                    school: schoolCtrl.text.trim(),
                    degree: degreeCtrl.text.trim(),
                    duration: durationCtrl.text.trim(),
                  ));
                });
                Navigator.pop(context);
                widget.onRefresh();
              },
            )
          ],
        );
      },
    );
  }

  void _showAddWorkDialog() {
    final TextEditingController roleCtrl = TextEditingController();
    final TextEditingController companyCtrl = TextEditingController();
    final TextEditingController durationCtrl = TextEditingController();

    showDialog(
      context: context,
      builder: (context) {
        return AlertDialog(
          title: const Text("Add Work Milestone", style: TextStyle(fontSize: 13, fontWeight: FontWeight.bold)),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: roleCtrl,
                decoration: const InputDecoration(labelText: "Job Role (e.g. Architect)", labelStyle: TextStyle(fontSize: 11)),
              ),
              TextField(
                controller: companyCtrl,
                decoration: const InputDecoration(labelText: "Firm / Company Name", labelStyle: TextStyle(fontSize: 11)),
              ),
              TextField(
                controller: durationCtrl,
                decoration: const InputDecoration(labelText: "Duration (e.g. 2024 - Present)", labelStyle: TextStyle(fontSize: 11)),
              ),
            ],
          ),
          actions: [
            TextButton(child: const Text("Cancel"), onPressed: () => Navigator.pop(context)),
            ElevatedButton(
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFFDC2626), foregroundColor: Colors.white),
              child: const Text("Add"),
              onPressed: () {
                if (roleCtrl.text.isEmpty || companyCtrl.text.isEmpty) return;
                setState(() {
                  widget.user.experience.add(WorkExperience(
                    id: "exp-${DateTime.now().millisecondsSinceEpoch}",
                    role: roleCtrl.text.trim(),
                    company: companyCtrl.text.trim(),
                    duration: durationCtrl.text.trim(),
                  ));
                });
                Navigator.pop(context);
                widget.onRefresh();
              },
            )
          ],
        );
      },
    );
  }
}

// ==========================================
// TAB 6: ADMIN PANEL CONSOLE (DEDICATED CONTROLLER)
// ==========================================

class AdminPanelTab extends StatefulWidget {
  final AlumniUser currentUser;
  final VoidCallback onRefresh;

  const AdminPanelTab({super.key, required this.currentUser, required this.onRefresh});

  @override
  State<AdminPanelTab> createState() => _AdminPanelTabState();
}

class _AdminPanelTabState extends State<AdminPanelTab> {
  // Creator Controllers
  final TextEditingController _annTitle = TextEditingController();
  final TextEditingController _annContent = TextEditingController();
  bool _annUrgent = false;

  final TextEditingController _evTitle = TextEditingController();
  final TextEditingController _evDesc = TextEditingController();
  final TextEditingController _evLoc = TextEditingController();
  final TextEditingController _evDate = TextEditingController();
  bool _evVirtual = false;

  final TextEditingController _jobTitle = TextEditingController();
  final TextEditingController _jobCompany = TextEditingController();
  final TextEditingController _jobSalary = TextEditingController();
  final TextEditingController _jobLocation = TextEditingController();
  final TextEditingController _jobDesc = TextEditingController();
  String _jobType = "Full-time";

  @override
  Widget build(BuildContext context) {
    // Basic Admin metrics calculations
    final int totalUsers = AppDatabase.users.length;
    final int totalEvents = AppDatabase.events.length;
    final int totalJobs = AppDatabase.jobs.length;
    final int verifiedCount = AppDatabase.users.where((u) => u.isVerified).length;
    final double verifiedRate = (verifiedCount / totalUsers) * 100;

    return SingleChildScrollView(
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Header Logged System Title
          Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: const Color(0xFF1E293B),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Row(
              children: [
                const Icon(Icons.shield, color: Color(0xFFFBBF24)),
                const SizedBox(width: 10),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text(
                        "ST. CECILIA'S CENTRAL CONSOLE",
                        style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 12),
                      ),
                      Text(
                        "Logged in as: ${widget.currentUser.name} (${widget.currentUser.role.toUpperCase()})",
                        style: const TextStyle(color: Colors.white70, fontSize: 10),
                      )
                    ],
                  ),
                )
              ],
            ),
          ),
          const SizedBox(height: 18),

          // Core Metrics row
          Row(
            children: [
              _buildMetricCard("TOTAL ALUMNI", totalUsers.toString(), Colors.blue),
              const SizedBox(width: 8),
              _buildMetricCard("VERIFIED", "${verifiedRate.toStringAsFixed(0)}%", Colors.green),
              const SizedBox(width: 8),
              _buildMetricCard("EVENTS", totalEvents.toString(), Colors.purple),
            ],
          ),
          const SizedBox(height: 18),

          // SECTION 1: USER REGISTRAR MANAGEMENTS
          const Text("VERIFY ALUMNI REQUESTS", style: TextStyle(fontWeight: FontWeight.bold, fontSize: 11, letterSpacing: 0.8, color: Colors.grey)),
          const Divider(height: 12),
          ListView.builder(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            itemCount: AppDatabase.users.length,
            itemBuilder: (context, idx) {
              final alumni = AppDatabase.users[idx];
              return Card(
                margin: const EdgeInsets.only(bottom: 8),
                child: ListTile(
                  dense: true,
                  leading: CircleAvatar(backgroundImage: NetworkImage(alumni.avatarUrl), radius: 14),
                  title: Text(alumni.name, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 11.5)),
                  subtitle: Text("Batch ${alumni.batch} • ${alumni.course}", style: const TextStyle(fontSize: 10)),
                  trailing: ElevatedButton(
                    onPressed: () {
                      setState(() {
                        alumni.isVerified = !alumni.isVerified;
                      });
                      widget.onRefresh();
                      ScaffoldMessenger.of(context).showSnackBar(
                        SnackBar(
                          content: Text("${alumni.name} verification status toggled!"),
                          backgroundColor: alumni.isVerified ? Colors.green : Colors.red,
                        ),
                      );
                    },
                    style: ElevatedButton.styleFrom(
                      backgroundColor: alumni.isVerified ? Colors.green.shade50 : const Color(0xFFDC2626).withOpacity(0.1),
                      foregroundColor: alumni.isVerified ? Colors.green : const Color(0xFFDC2626),
                      elevation: 0,
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 0),
                    ),
                    child: Text(alumni.isVerified ? "VERIFIED (TAP TO REVOKE)" : "TAP TO VERIFY", style: const TextStyle(fontSize: 8.5, fontWeight: FontWeight.bold)),
                  ),
                ),
              );
            },
          ),
          const SizedBox(height: 20),

          // SECTION 2: PUBLISHING UTILITIES
          const Text("PUBLISHING TERMINALS", style: TextStyle(fontWeight: FontWeight.bold, fontSize: 11, letterSpacing: 0.8, color: Colors.grey)),
          const Divider(height: 12),

          _buildCollapsiblePanel("Publish Official Announcement / Memo", Icons.campaign, [
            TextField(controller: _annTitle, decoration: const InputDecoration(labelText: "Memo Title", labelStyle: TextStyle(fontSize: 11))),
            TextField(controller: _annContent, maxLines: 2, decoration: const InputDecoration(labelText: "Memo Content Details", labelStyle: TextStyle(fontSize: 11))),
            Row(
              children: [
                Checkbox(value: _annUrgent, activeColor: const Color(0xFFDC2626), onChanged: (v) => setState(() => _annUrgent = v!)),
                const Text("Mark as Urgent Broadcast", style: TextStyle(fontSize: 11)),
              ],
            ),
            const SizedBox(height: 10),
            ElevatedButton(
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFFDC2626), foregroundColor: Colors.white, minimumSize: const Size(double.infinity, 38)),
              child: const Text("DISPATCH MEMO CIRCULAR", style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold)),
              onPressed: () {
                final t = _annTitle.text.trim();
                final c = _annContent.text.trim();
                if (t.isEmpty || c.isEmpty) return;

                final newAnn = Announcement(
                  id: "ann-${DateTime.now().millisecondsSinceEpoch}",
                  title: t,
                  content: c,
                  isImportant: _annUrgent,
                  date: "Today",
                  author: widget.currentUser.name,
                );

                setState(() {
                  AppDatabase.announcements.insert(0, newAnn);
                });
                _annTitle.clear();
                _annContent.clear();
                _annUrgent = false;
                widget.onRefresh();
                ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text("Announcement published successfully!"), backgroundColor: Colors.green));
              },
            )
          ]),

          const SizedBox(height: 10),

          _buildCollapsiblePanel("Organize New Alumni Event", Icons.event, [
            TextField(controller: _evTitle, decoration: const InputDecoration(labelText: "Event Title", labelStyle: TextStyle(fontSize: 11))),
            TextField(controller: _evDesc, maxLines: 2, decoration: const InputDecoration(labelText: "Description", labelStyle: TextStyle(fontSize: 11))),
            TextField(controller: _evLoc, decoration: const InputDecoration(labelText: "Location (Room, Pavilion or URL)", labelStyle: TextStyle(fontSize: 11))),
            TextField(controller: _evDate, decoration: const InputDecoration(labelText: "Date & Time (e.g. October 24 • 6:00 PM)", labelStyle: TextStyle(fontSize: 11))),
            Row(
              children: [
                Checkbox(value: _evVirtual, activeColor: const Color(0xFFDC2626), onChanged: (v) => setState(() => _evVirtual = v!)),
                const Text("This is a virtual Webinar", style: TextStyle(fontSize: 11)),
              ],
            ),
            const SizedBox(height: 10),
            ElevatedButton(
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFFDC2626), foregroundColor: Colors.white, minimumSize: const Size(double.infinity, 38)),
              child: const Text("LAUNCH EVENT CAMPAIGN", style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold)),
              onPressed: () {
                final t = _evTitle.text.trim();
                final d = _evDesc.text.trim();
                final l = _evLoc.text.trim();
                final dt = _evDate.text.trim();
                if (t.isEmpty || d.isEmpty) return;

                final newEv = AlumniEvent(
                  id: "ev-${DateTime.now().millisecondsSinceEpoch}",
                  title: t,
                  description: d,
                  date: dt.isEmpty ? "October 24, 2026 • 6:00 PM" : dt,
                  location: l.isEmpty ? "SCC Main Campus Cebu" : l,
                  isVirtual: _evVirtual,
                  isImportant: true,
                  likes: [],
                  comments: [],
                  rsvps: {},
                );

                setState(() {
                  AppDatabase.events.insert(0, newEv);
                });
                _evTitle.clear();
                _evDesc.clear();
                _evLoc.clear();
                _evDate.clear();
                _evVirtual = false;
                widget.onRefresh();
                ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text("Alumni Event created!"), backgroundColor: Colors.green));
              },
            )
          ]),

          const SizedBox(height: 10),

          _buildCollapsiblePanel("Publish Southern Cebu Jobs Reference", Icons.work, [
            TextField(controller: _jobTitle, decoration: const InputDecoration(labelText: "Job Position Title", labelStyle: TextStyle(fontSize: 11))),
            TextField(controller: _jobCompany, decoration: const InputDecoration(labelText: "Hiring Company Name", labelStyle: TextStyle(fontSize: 11))),
            TextField(controller: _jobSalary, decoration: const InputDecoration(labelText: "Salary Range (e.g. Php 45,000)", labelStyle: TextStyle(fontSize: 11))),
            TextField(controller: _jobLocation, decoration: const InputDecoration(labelText: "Location", labelStyle: TextStyle(fontSize: 11))),
            TextField(controller: _jobDesc, maxLines: 2, decoration: const InputDecoration(labelText: "Description / Skill Requirements", labelStyle: TextStyle(fontSize: 11))),
            const SizedBox(height: 8),
            Row(
              children: [
                const Text("Job Classification: ", style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Colors.grey)),
                DropdownButton<String>(
                  value: _jobType,
                  style: const TextStyle(fontSize: 11, color: Colors.black),
                  onChanged: (v) {
                    if (v != null) setState(() => _jobType = v);
                  },
                  items: ["Full-time", "Part-time", "Contract", "Remote"].map((t) => DropdownMenuItem(value: t, child: Text(t))).toList(),
                ),
              ],
            ),
            const SizedBox(height: 10),
            ElevatedButton(
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFFDC2626), foregroundColor: Colors.white, minimumSize: const Size(double.infinity, 38)),
              child: const Text("BROADCAST CAREER OPPORTUNITY", style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold)),
              onPressed: () {
                final t = _jobTitle.text.trim();
                final c = _jobCompany.text.trim();
                final s = _jobSalary.text.trim();
                final l = _jobLocation.text.trim();
                final d = _jobDesc.text.trim();

                if (t.isEmpty || c.isEmpty) return;

                final newJob = JobOpportunity(
                  id: "job-${DateTime.now().millisecondsSinceEpoch}",
                  title: t,
                  company: c,
                  location: l.isEmpty ? "Cebu, Philippines" : l,
                  salary: s.isEmpty ? "Confidential" : s,
                  type: _jobType,
                  description: d,
                  postedBy: widget.currentUser.id,
                  date: "Today",
                );

                setState(() {
                  AppDatabase.jobs.insert(0, newJob);
                });
                _jobTitle.clear();
                _jobCompany.clear();
                _jobSalary.clear();
                _jobLocation.clear();
                _jobDesc.clear();
                widget.onRefresh();
                ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text("Career circular posted!"), backgroundColor: Colors.green));
              },
            )
          ]),
        ],
      ),
    );
  }

  Widget _buildMetricCard(String title, String value, Color color) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(10),
          border: Border.all(color: Colors.grey.shade200),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title, style: TextStyle(fontSize: 9, color: Colors.grey.shade600, fontWeight: FontWeight.bold)),
            const SizedBox(height: 4),
            Text(
              value,
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.w900, color: color),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildCollapsiblePanel(String headerTitle, IconData icon, List<Widget> children) {
    return Card(
      child: ExpansionTile(
        leading: CircleAvatar(backgroundColor: const Color(0xFFDC2626).withOpacity(0.1), child: Icon(icon, color: const Color(0xFFDC2626), size: 16)),
        title: Text(headerTitle, style: const TextStyle(fontSize: 11.5, fontWeight: FontWeight.bold)),
        children: [
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 8.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: children,
            ),
          )
        ],
      ),
    );
  }
}
