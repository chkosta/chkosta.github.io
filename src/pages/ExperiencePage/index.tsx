import React from "react";
import { IExperiencePageProps } from "./types";
import { useTheme } from "@mui/material/styles";
import { Box, Typography, useMediaQuery } from "@mui/material";

const ExperiencePage = (props: IExperiencePageProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ ...(!isMobile && { m: "0 200px" }) }}>
      <Typography fontSize={18} fontWeight={"bold"}>
        PROFESSIONAL SUMMARY
      </Typography>
      <Typography mt={1}>
        Experienced Full-Stack Developer specializing in the design,
        development, and deployment of scalable web applications and backend
        services. Strong expertise in React.js, Next.js, Node.js, TypeScript,
        PostgreSQL, RESTful APIs, and Microservices Architecture. Passionate
        about writing modular, maintainable, and reusable code across both the
        frontend and backend.
      </Typography>

      <Typography fontSize={18} fontWeight={"bold"} mt={5}>
        PROFESSIONAL EXPERIENCE
      </Typography>
      <Typography mt={1} fontSize={16}>
        <span style={{ fontWeight: "bold" }}>Full-Stack Developer</span> |
        Cellock Ltd (Nicosia, Cyprus)
      </Typography>
      <Typography mt={1} component="ul">
        <li>
          Designed, developed and maintained web applications and backend
          services using TypeScript, React.js, Next.js, Node.js, and PostgreSQL.
        </li>
        <li>
          Built reusable frontend components and responsive user interfaces
          following modern component-based development practices and clean
          architecture principles.
        </li>
        <li>
          Designed and developed secure RESTful APIs, implementing
          authentication, authorization, and third-party integrations.
        </li>
        <li>
          Developed and enhanced business functionality within a microservices
          architecture, delivering scalable and maintainable solutions.
        </li>
        <li>
          Containerized applications using Docker and contributed to CI/CD
          deployment pipelines to improve release reliability and developer
          productivity.
        </li>
        <li>
          Participated in code reviews and enforced best practices to improve
          code quality and team productivity.
        </li>
      </Typography>

      <Typography fontSize={18} fontWeight={"bold"} mt={5}>
        PROJECTS
      </Typography>
      <Typography mt={1} fontSize={16}>
        <span style={{ fontWeight: "bold" }}>Quizzify</span> | Cross-Platform
        Application
      </Typography>
      <Typography mt={1} component="ul">
        <li>
          Developed and launched a cross-platform application featuring
          interactive games, custom game creation, AI-assisted content
          generation, and real-time multiplayer experiences.
        </li>
        <li>
          Developed an administration portal providing user management, platform
          analytics, and administrative tools for monitoring and managing
          platform operations.
        </li>
        <li>
          Designed and implemented frontend and backend functionality across web
          and mobile platforms, delivering a seamless user experience.
        </li>
        <li>
          Technologies used include Next.js, React Native, Expo, TypeScript,
          Node.js, Express.js, Socket.IO, and PostgreSQL.
        </li>
      </Typography>

      <Typography fontSize={18} fontWeight={"bold"} mt={5}>
        EDUCATION & ACADEMIC RESEARCH
      </Typography>
      <Typography mt={1} fontSize={16}>
        <span style={{ fontWeight: "bold" }}>
          Integrated Master in Computer Engineering & Informatics
        </span>{" "}
        | University of Patras (Patras, Greece)
      </Typography>
      <Typography mt={1}>
        <span style={{ fontWeight: "bold" }}>Thesis:</span> Experimenting with
        Sim2Real Methods in Robotics Tasks
      </Typography>
      <Typography mt={1} component="ul">
        <li>
          Investigated Sim2Real transfer in robotics by evaluating Domain
          Randomization as a method for bridging the reality gap between
          simulated and physical robotic systems. Developed and benchmarked
          Reinforcement Learning agents across multiple control tasks, including
          pendulum stabilization, robotic arm joint control, and manipulation
          with the Franka Emika robot. Demonstrated improved policy robustness
          and cross-domain generalization through systematic experimentation
          using Python, PyTorch, Stable-Baselines3, RobotDART, and OpenAI Gym.
        </li>
      </Typography>

      <Typography fontSize={18} fontWeight={"bold"} mt={5}>
        CERTIFICATIONS
      </Typography>
      <Typography mt={1} fontSize={16}>
        <span style={{ fontWeight: "bold" }}>Deep Learning Specialization</span>{" "}
        | DeepLearning.AI
      </Typography>
      <Typography mt={1} component="ul">
        <li>
          Completed a five-course specialization covering neural networks, deep
          learning, convolutional neural networks, sequence models, and
          practical machine learning techniques such as optimization,
          regularization, and hyperparameter tuning.
        </li>
      </Typography>

      <Typography mt={5}>
        <span style={{ fontWeight: "bold" }}>
          <u>Note:</u>
        </span>{" "}
        This is a short version of my CV. For work-related inquiries or complete
        PDF version of this page please reach out to me.
      </Typography>
    </Box>
  );
};

export default ExperiencePage;
