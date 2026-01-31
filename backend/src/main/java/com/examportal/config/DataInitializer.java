package com.examportal.config;

import com.examportal.entity.PaymentSettings;
import com.examportal.entity.User;
import com.examportal.repository.PaymentSettingsRepository;
import com.examportal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PaymentSettingsRepository paymentSettingsRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Create default admin if not exists
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@examportal.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(User.Role.ADMIN);
            admin.setFirstName("System");
            admin.setLastName("Administrator");
            admin.setSubscribed(true);
            userRepository.save(admin);
            System.out.println("Default admin user created: admin / admin123");
        }

        // Create default teacher if not exists
        if (!userRepository.existsByUsername("teacher")) {
            User teacher = new User();
            teacher.setUsername("teacher");
            teacher.setEmail("teacher@examportal.com");
            teacher.setPassword(passwordEncoder.encode("teacher123"));
            teacher.setRole(User.Role.TEACHER);
            teacher.setFirstName("Demo");
            teacher.setLastName("Teacher");
            userRepository.save(teacher);
            System.out.println("Default teacher user created: teacher / teacher123");
        }

        // Create default student if not exists
        if (!userRepository.existsByUsername("student")) {
            User student = new User();
            student.setUsername("student");
            student.setEmail("student@examportal.com");
            student.setPassword(passwordEncoder.encode("student123"));
            student.setRole(User.Role.STUDENT);
            student.setFirstName("Demo");
            student.setLastName("Student");
            userRepository.save(student);
            System.out.println("Default student user created: student / student123");
        }

        // Create default payment settings if not exists
        if (paymentSettingsRepository.count() == 0) {
            PaymentSettings settings = new PaymentSettings();
            settings.setGatewayName("MOCK_GATEWAY");
            settings.setEnabled(true);
            settings.setTestMode(true);
            settings.setMonthlyPrice(299.0);
            settings.setYearlyPrice(2499.0);
            paymentSettingsRepository.save(settings);
            System.out.println("Default payment settings created");
        }
    }
}
