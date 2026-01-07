import { db } from "./db";
import {
  courses,
  modules,
  tools,
  agents,
  blogPosts,
  users,
  forumPosts,
} from "@shared/schema";

async function seed() {
  console.log("🌱 Seeding database...");

  // Create system admin user for blog/forum content
  console.log("Creating admin user...");
  const [adminUser] = await db.insert(users).values({
    id: "admin-system-user",
    email: "admin@agenteduc.com",
    username: "admin",
    password: "hashed_password_placeholder", // Since this is a seed file, we use a placeholder or should hash it if we want it usable
    firstName: "Agent",
    lastName: "Educators",
  }).onConflictDoNothing().returning();

  const adminId = adminUser?.id || "admin-system-user";

  // Seed Courses
  console.log("Creating courses...");
  const [course1] = await db.insert(courses).values({
    title: "Building Your First AI Subject Tutor",
    description: "Learn to create custom AI agents tailored to your specific curriculum and teaching needs. This comprehensive course covers prompt engineering, platform selection, and best practices for educational AI.",
    difficulty: "Beginner",
    duration: "4 weeks",
    isPremium: false,
  }).returning();

  const [course2] = await db.insert(courses).values({
    title: "Advanced Prompt Engineering for Educators",
    description: "Master advanced techniques for creating powerful AI agents. Learn how to write sophisticated prompts, integrate knowledge bases, and create multimodal learning experiences.",
    difficulty: "Advanced",
    duration: "6 weeks",
    isPremium: true,
  }).returning();

  const [course3] = await db.insert(courses).values({
    title: "AI-Powered Assessment and Feedback",
    description: "Discover how to use AI to streamline assessment, provide personalized feedback, and track student progress effectively.",
    difficulty: "Intermediate",
    duration: "3 weeks",
    isPremium: false,
  }).returning();

  // Seed Modules for Course 1
  console.log("Creating modules...");
  await db.insert(modules).values([
    {
      courseId: course1.id,
      title: "Understanding AI Agents for Education",
      order: 1,
      content: "In this module, you'll learn what AI agents are, how they differ from standard ChatGPT interactions, and explore real-world use cases in education. We'll cover the fundamentals of AI in teaching and how agents can enhance learning outcomes.",
      duration: "45 minutes",
    },
    {
      courseId: course1.id,
      title: "Prompt Engineering Fundamentals",
      order: 2,
      content: "Master the art of writing effective prompts. Learn how to map your curriculum to AI capabilities, incorporate exam board specifications, and create prompts that deliver consistent, high-quality educational content.",
      duration: "1 hour",
    },
    {
      courseId: course1.id,
      title: "Building Your First Agent",
      order: 3,
      content: "Step-by-step tutorial on creating your first AI teaching agent. Choose your platform (Custom GPT or Claude Project), implement your prompts, and test your agent with real classroom scenarios.",
      duration: "1.5 hours",
    },
    {
      courseId: course1.id,
      title: "Advanced Techniques",
      order: 4,
      content: "Take your agents to the next level. Learn how to add knowledge bases, create assessment tools, implement multimodal capabilities, and fine-tune for specific student needs.",
      duration: "2 hours",
    },
    {
      courseId: course1.id,
      title: "Sharing and Scaling",
      order: 5,
      content: "Learn how to publish your agent, gather feedback from colleagues and students, and continuously improve based on real-world usage. Join the community and collaborate with other educators.",
      duration: "1 hour",
    },
  ]);

  // Seed Tools
  console.log("Creating AI tools...");
  await db.insert(tools).values([
    {
      name: "ChatGPT",
      description: "OpenAI's powerful conversational AI. Create custom GPTs tailored to your teaching needs with your own instructions and knowledge bases.",
      category: "Content Creation",
      pricingModel: "Freemium",
      features: ["Custom GPTs", "Knowledge base integration", "Multimodal support", "API access"],
      websiteUrl: "https://chat.openai.com",
      bestFor: "Teachers who want customizable AI assistants",
    },
    {
      name: "Claude",
      description: "Anthropic's AI assistant with strong reasoning capabilities. Use Projects to create curriculum-specific AI tutors with uploaded resources.",
      category: "Content Creation",
      pricingModel: "Freemium",
      features: ["Claude Projects", "Document upload", "Strong reasoning", "Ethical AI"],
      websiteUrl: "https://claude.ai",
      bestFor: "Educators needing thoughtful, nuanced responses",
    },
    {
      name: "MagicSchool AI",
      description: "AI tools specifically designed for teachers. Generate lesson plans, assessments, and educational content quickly and efficiently.",
      category: "Lesson Planning",
      pricingModel: "Freemium",
      features: ["Lesson plan generator", "Quiz creator", "Rubric builder", "IEP assistant"],
      websiteUrl: "https://www.magicschool.ai",
      bestFor: "K-12 teachers seeking ready-made educational tools",
    },
    {
      name: "Diffit",
      description: "Instantly adapt any text to different reading levels. Perfect for differentiation and inclusive teaching practices.",
      category: "Content Creation",
      pricingModel: "Free",
      features: ["Reading level adaptation", "Question generation", "Vocabulary support", "Standards alignment"],
      websiteUrl: "https://www.diffit.me",
      bestFor: "Teachers working with diverse reading abilities",
    },
    {
      name: "Curipod",
      description: "Create interactive lessons with AI-generated polls, word clouds, and open questions to engage students in real-time.",
      category: "Student Engagement",
      pricingModel: "Freemium",
      features: ["Interactive slides", "Real-time participation", "AI lesson generation", "Student analytics"],
      websiteUrl: "https://curipod.com",
      bestFor: "Teachers wanting interactive, engaging lessons",
    },
    {
      name: "Brisk Teaching",
      description: "AI-powered Chrome extension for instant feedback, grading assistance, and personalized learning resources.",
      category: "Assessment & Feedback",
      pricingModel: "Freemium",
      features: ["Auto-grading", "Feedback generator", "Learning level detection", "Resource creation"],
      websiteUrl: "https://www.briskteaching.com",
      bestFor: "Teachers who need efficient grading and feedback tools",
    },
    {
      name: "Eduaide.ai",
      description: "Comprehensive AI platform for educators with 100+ tools for planning, assessment, and communication.",
      category: "Professional Development",
      pricingModel: "Paid",
      features: ["100+ educational tools", "Custom prompts", "Resource library", "Collaboration features"],
      websiteUrl: "https://www.eduaide.ai",
      bestFor: "Teachers seeking an all-in-one AI toolkit",
    },
    {
      name: "Khanmigo",
      description: "Khan Academy's AI tutor and teaching assistant. Provides personalized learning support for students and planning help for teachers.",
      category: "Student Engagement",
      pricingModel: "Paid",
      features: ["AI tutor", "Socratic questioning", "Progress tracking", "Teacher dashboard"],
      websiteUrl: "https://www.khanacademy.org/khan-labs",
      bestFor: "Math and science teachers using Khan Academy",
    },
    {
      name: "Quizlet AI",
      description: "AI-enhanced study tools with smart flashcards, practice tests, and adaptive learning features.",
      category: "Assessment & Feedback",
      pricingModel: "Freemium",
      features: ["AI-generated questions", "Smart study modes", "Progress tracking", "Collaborative learning"],
      websiteUrl: "https://quizlet.com",
      bestFor: "Teachers creating study materials and quizzes",
    },
    {
      name: "Canva AI",
      description: "Design platform with AI features for creating beautiful educational materials, presentations, and infographics.",
      category: "Content Creation",
      pricingModel: "Freemium",
      features: ["AI image generation", "Template library", "Collaboration tools", "Brand kit"],
      websiteUrl: "https://www.canva.com",
      bestFor: "Teachers creating visually appealing learning materials",
    },
    {
      name: "Gemini",
      description: "Google's multimodal AI with strong integration across Google Workspace. Great for educators already using Google tools.",
      category: "Content Creation",
      pricingModel: "Free",
      features: ["Google Workspace integration", "Multimodal support", "Code generation", "Research capabilities"],
      websiteUrl: "https://gemini.google.com",
      bestFor: "Educators using Google Classroom and Workspace",
    },
    {
      name: "Perplexity",
      description: "AI-powered research assistant with cited sources. Perfect for teaching research skills and fact-checking.",
      category: "Content Creation",
      pricingModel: "Freemium",
      features: ["Source citations", "Academic mode", "Follow-up questions", "Knowledge synthesis"],
      websiteUrl: "https://www.perplexity.ai",
      bestFor: "Research projects and teaching information literacy",
    },
    {
      name: "Gradescope",
      description: "AI-assisted grading platform that streamlines assessment and provides detailed analytics on student performance.",
      category: "Assessment & Feedback",
      pricingModel: "Freemium",
      features: ["AI grading assistance", "Rubric builder", "Analytics dashboard", "Question grouping"],
      websiteUrl: "https://www.gradescope.com",
      bestFor: "Teachers grading large volumes of assessments",
    },
    {
      name: "Turnitin",
      description: "Plagiarism detection with AI writing detection capabilities. Helps maintain academic integrity in the AI era.",
      category: "Assessment & Feedback",
      pricingModel: "Paid",
      features: ["Plagiarism detection", "AI writing detection", "Originality reports", "Feedback tools"],
      websiteUrl: "https://www.turnitin.com",
      bestFor: "Maintaining academic integrity and detecting AI-generated work",
    },
    {
      name: "Otter.ai",
      description: "AI-powered transcription for lectures and meetings. Create searchable notes and summaries automatically.",
      category: "Administrative Tasks",
      pricingModel: "Freemium",
      features: ["Real-time transcription", "Speaker identification", "Meeting summaries", "Integration with Zoom"],
      websiteUrl: "https://otter.ai",
      bestFor: "Recording and transcribing lectures and meetings",
    },
  ]);

  // Seed Forum Posts
  console.log("Creating forum posts...");
  await db.insert(forumPosts).values([
    {
      userId: adminId,
      title: "Getting Started with ChatGPT Custom GPTs",
      content: "I've just created my first custom GPT for teaching AP Biology, and the experience has been amazing! Here's what I did:\n\n1. Started with the official OpenAI guide\n2. Uploaded my course curriculum as a knowledge base\n3. Wrote detailed instructions for the AI to follow exam board specifications\n4. Tested extensively with past exam questions\n\nThe students are already loving it! Has anyone else tried this? Would love to hear your experiences.",
      category: "Agent Builds",
      likes: 12,
      isPinned: false,
    },
    {
      userId: adminId,
      title: "Best Practices for Prompt Engineering in Education",
      content: "After working with AI agents for the past few months, here are the key lessons I've learned:\n\n1. Specificity is crucial - the more detail in your instructions, the better\n2. Test with real student work, not just theoretical examples\n3. Update your prompts based on student feedback\n4. Always have a human in the loop for grading\n\nWhat practices have you found most effective?",
      category: "Best Practices",
      likes: 28,
      isPinned: true,
    },
    {
      userId: adminId,
      title: "Success Story: My Year 9 Students Built Their Own AI Tutors",
      content: "This term, I had my Year 9 students learn about prompt engineering and each build their own AI tutor for a topic of their choice. The results were incredible:\n\n- Students deepened their understanding by teaching the AI\n- They learned about biases and limitations of AI\n- The tutors they created actually helped their classmates study\n\nIt was the most engaged I've ever seen my class. Has anyone tried having students build their own agents?",
      category: "Success Stories",
      likes: 45,
      isPinned: true,
    },
  ]);

  // Seed Agents
  console.log("Creating sample agents...");
  await db.insert(agents).values([
    {
      creatorId: adminId,
      name: "GCSE Biology Tutor",
      subject: "Biology",
      description: "A comprehensive AI tutor for AQA GCSE Biology. Covers all topics from the specification with exam-style questions, model answers, and detailed explanations.",
      examBoard: "AQA",
      platform: "Custom GPT",
      status: "approved",
      tags: ["Biology", "GCSE", "Science", "AQA"],
      rating: 4.8,
      ratingCount: 24,
    },
    {
      creatorId: adminId,
      name: "A-Level Chemistry Problem Solver",
      subject: "Chemistry",
      description: "Expert problem-solving tutor for A-Level Chemistry. Specializes in mechanism explanations, calculation walkthroughs, and practical experiment guidance.",
      examBoard: "OCR",
      platform: "Claude Project",
      status: "approved",
      tags: ["Chemistry", "A-Level", "Science", "OCR"],
      rating: 4.6,
      ratingCount: 18,
    },
    {
      creatorId: adminId,
      name: "English Literature Essay Coach",
      subject: "English Literature",
      description: "Help students craft compelling literary essays. Guides them through analysis techniques, essay structure, and textual reference integration for GCSE English Literature.",
      examBoard: "Edexcel",
      platform: "Custom GPT",
      status: "approved",
      tags: ["English", "Literature", "GCSE", "Essays"],
      rating: 4.9,
      ratingCount: 32,
    },
    {
      creatorId: adminId,
      name: "Mandarin Chinese Language Partner",
      subject: "Languages",
      description: "Interactive conversation practice for Mandarin learners. Focuses on conversational fluency, tone practice, and cultural context from beginner to intermediate level.",
      examBoard: "Pearson",
      platform: "Claude Project",
      status: "approved",
      tags: ["Languages", "Mandarin", "Conversation"],
      rating: 4.7,
      ratingCount: 22,
    },
    {
      creatorId: adminId,
      name: "History Essay Structure Mentor",
      subject: "History",
      description: "Teaches students how to structure historical essays with clear arguments, evidence integration, and historiographical awareness. Perfect for A-Level History.",
      examBoard: "AQA",
      platform: "Custom GPT",
      status: "approved",
      tags: ["History", "A-Level", "Essays", "Analysis"],
      rating: 4.5,
      ratingCount: 15,
    },
    {
      creatorId: adminId,
      name: "Psychology Research Method Guide",
      subject: "Psychology",
      description: "Master research methods and statistics for A-Level Psychology. Includes study design explanation, statistical analysis, and exam-specific guidance.",
      examBoard: "Edexcel",
      platform: "Claude Project",
      status: "approved",
      tags: ["Psychology", "Research", "Statistics", "A-Level"],
      rating: 4.4,
      ratingCount: 12,
    },
  ]);

  // Seed Blog Posts
  console.log("Creating blog posts...");
  await db.insert(blogPosts).values([
    {
      authorId: adminId,
      title: "Getting Started with AI Agents in Your Classroom",
      content: "AI agents are revolutionizing education, but where do you start? This comprehensive guide walks you through the basics of implementing AI in your teaching practice. We'll cover everything from choosing the right platform to writing your first prompts, with practical examples from real classrooms.\n\nFirst, understand that AI agents are different from simple chatbots. They're designed to maintain context, follow specific instructions, and adapt to your curriculum needs. Whether you're teaching GCSE Biology or A-Level Mathematics, AI agents can be customized to support your specific learning objectives.\n\nStart small: create a simple homework helper or study companion for your students. Test it thoroughly yourself before introducing it to your class. Gather feedback and iterate based on what works and what doesn't. Remember, the goal is to enhance your teaching, not replace it.",
      excerpt: "New to AI agents? This beginner-friendly guide covers everything you need to know to start using AI in your classroom effectively.",
      category: "Getting Started",
      readTime: "8 min read",
    },
    {
      authorId: adminId,
      title: "5 Prompt Templates Every Teacher Needs",
      content: "Struggling to get good results from AI? The secret is in the prompts. Here are five battle-tested templates that work across subjects and year groups:\n\n1. The Curriculum Mapper: 'You are an expert [subject] teacher. Create a lesson plan for [topic] aligned with [exam board] [level] specifications...'\n\n2. The Differentiation Helper: 'Adapt this text for students reading at [level]. Maintain key concepts while adjusting vocabulary and sentence complexity...'\n\n3. The Assessment Creator: 'Generate [number] exam-style questions for [topic] following [exam board] mark scheme conventions. Include answers and marking guidance...'\n\n4. The Feedback Generator: 'Provide constructive feedback on this student work for [assessment]. Focus on [criteria] and suggest specific improvements...'\n\n5. The Resource Designer: 'Create engaging classroom activities for [topic] suitable for [age group]. Include materials needed and step-by-step instructions...'\n\nEach template can be customized with your specific requirements. The key is being specific about context, desired format, and quality criteria.",
      excerpt: "Save hours of work with these five proven prompt templates designed specifically for educators.",
      category: "Best Practices",
      readTime: "6 min read",
    },
    {
      authorId: adminId,
      title: "Case Study: How Sarah Built a GCSE Biology Tutor",
      content: "Sarah Thompson, a biology teacher at Riverside Academy, was spending hours answering the same student questions outside of class. She decided to create an AI tutor to provide 24/7 support to her GCSE students.\n\nHer approach was methodical:\n\nWeek 1: She analyzed common student questions and identified knowledge gaps. Week 2: She created a detailed prompt incorporating AQA GCSE Biology specifications. Week 3: She tested the agent with past papers and refined responses. Week 4: She launched with a pilot group of volunteers.\n\nThe results were remarkable. Students reported feeling more confident approaching difficult topics. Sarah's evening email load dropped by 60%. Most importantly, class discussions became deeper as students came prepared with better questions.\n\nKey learnings: Start with a narrow focus (Sarah began with just cell biology), test extensively before rolling out, and maintain the AI as a supplement to teaching, not a replacement.\n\nSarah's advice: 'Don't try to build everything at once. Start with one topic, make it excellent, then expand from there.'",
      excerpt: "Learn how one teacher created an AI biology tutor that transformed her students' learning experience and saved her countless hours.",
      category: "Case Studies",
      readTime: "10 min read",
    },
    {
      authorId: adminId,
      title: "The Ethics of AI in Education: A Teacher's Guide",
      content: "As AI becomes more prevalent in education, we must address critical ethical questions. This isn't about whether to use AI, but how to use it responsibly.\n\nKey considerations:\n\nTransparency: Always tell students when they're interacting with AI. Explain how it works and its limitations.\n\nEquity: Ensure all students have equal access to AI tools. Don't create a two-tier system where only some can benefit.\n\nData Privacy: Understand what data AI tools collect and how it's used. Never share sensitive student information without proper safeguards.\n\nAcademic Integrity: Teach students to use AI as a tool for learning, not a shortcut. Set clear expectations about acceptable use.\n\nCritical Thinking: Help students understand AI limitations. It can hallucinate facts, perpetuate biases, and lacks human judgment.\n\nProfessional Balance: Use AI to enhance your teaching, but maintain the irreplaceable human elements: empathy, judgment, and relationship-building.\n\nThe goal is augmented intelligence, not artificial replacement. AI should free you to do more of what only humans can do: inspire, motivate, and connect with students on a personal level.",
      excerpt: "Navigate the ethical challenges of AI in education with this thoughtful guide to responsible implementation.",
      category: "AI Tools",
      readTime: "12 min read",
    },
    {
      authorId: adminId,
      title: "Comparing AI Platforms: Which is Best for Your Subject?",
      content: "Not all AI platforms are created equal. Choosing the right one depends on your subject, teaching style, and specific needs.\n\nChatGPT Custom GPTs:\nBest for: Structured, consistent interactions\nStrengths: Easy knowledge base integration, reliable performance\nIdeal subjects: STEM, languages, exam preparation\n\nClaude Projects:\nBest for: Nuanced, thoughtful responses\nStrengths: Excellent with long documents, ethical reasoning\nIdeal subjects: Humanities, essay feedback, complex discussions\n\nGemini:\nBest for: Google Workspace integration\nStrengths: Seamless with Google Classroom, multimodal\nIdeal subjects: Any, especially if already using Google tools\n\nDomain-Specific Tools:\nMagicSchool AI: Quick lesson planning and resource creation\nDiffit: Reading differentiation\nCuripod: Interactive engagement\n\nThe best approach? Use multiple tools for different purposes. ChatGPT for homework help, Claude for essay feedback, MagicSchool for quick planning. Don't feel locked into one ecosystem.\n\nExperiment with free tiers first. Once you find what works, the paid versions offer significant improvements.\n\nRemember: The best AI tool is the one you'll actually use consistently. Start simple and build from there.",
      excerpt: "Compare the major AI platforms and discover which ones are best suited for your teaching subject and style.",
      category: "AI Tools",
      readTime: "9 min read",
    },
  ]);

  console.log("✅ Seeding completed successfully!");
}

seed()
  .catch((error) => {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
