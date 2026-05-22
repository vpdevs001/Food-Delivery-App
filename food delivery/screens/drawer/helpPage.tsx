import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors } from "../../constants/colors";
interface FAQItem {
  question: string;
  answer: string;
}
const HelpPage: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const faqs: FAQItem[] = [
    {
      question: "How do I track my order?",
      answer:
        'You can track your order in the "Orders" tab. You\'ll see real-time updates on your delivery status.',
    },
    {
      question: "Can I cancel my order?",
      answer:
        "You can cancel an order within 2 minutes of placing it. After that, contact our support team.",
    },
    {
      question: "What are the delivery charges?",
      answer:
        "Delivery charges are $2.99 per order. Free delivery on orders above $30 in select areas.",
    },
    {
      question: "How do I add a new address?",
      answer:
        "Go to Profile > Delivery Addresses to add or edit your delivery addresses.",
    },
    {
      question: "What payment methods are accepted?",
      answer:
        "We accept all major credit cards, debit cards, and digital wallets.",
    },
  ];
  const toggleExpanded = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Help & Support</Text>
        <Text style={styles.headerSubtitle}>Get answers to your questions</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.contactSection}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
          <ContactOption
            icon="mail"
            title="Email"
            value="support@fooddelivery.com"
          />
          <ContactOption icon="phone" title="Phone" value="+1 (555) 123-4567" />
          <ContactOption icon="chat" title="Live Chat" value="Available 24/7" />
        </View>

        <View style={styles.faqSection}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isExpanded={expandedIndex === index}
              onPress={() => toggleExpanded(index)}
            />
          ))}
        </View>

        <View style={styles.resourcesSection}>
          <Text style={styles.sectionTitle}>Resources</Text>
          <ResourceLink
            icon="description"
            title="User Guide"
            onPress={() => {}}
          />
          <ResourceLink
            icon="gavel"
            title="Terms & Conditions"
            onPress={() => {}}
          />
          <ResourceLink
            icon="privacy-tip"
            title="Privacy Policy"
            onPress={() => {}}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
interface ContactOptionProps {
  icon: string;
  title: string;
  value: string;
}
const ContactOption: React.FC<ContactOptionProps> = ({
  icon,
  title,
  value,
}) => (
  <View style={styles.contactOption}>
    <MaterialIcons name={icon as any} size={20} color={Colors.light.primary} />
    <View style={styles.contactContent}>
      <Text style={styles.contactTitle}>{title}</Text>
      <Text style={styles.contactValue}>{value}</Text>
    </View>
  </View>
);
interface FAQItemProps {
  question: string;
  answer: string;
  isExpanded: boolean;
  onPress: () => void;
}
const FAQItem: React.FC<FAQItemProps> = ({
  question,
  answer,
  isExpanded,
  onPress,
}) => (
  <Pressable
    style={[styles.faqItem, isExpanded && styles.faqItemExpanded]}
    onPress={onPress}
  >
    <View style={styles.faqQuestionContainer}>
      <Text style={styles.faqQuestion}>{question}</Text>
      <MaterialIcons
        name={isExpanded ? "expand-less" : "expand-more"}
        size={24}
        color={Colors.light.primary}
      />
    </View>
    {isExpanded && <Text style={styles.faqAnswer}>{answer}</Text>}
  </Pressable>
);
interface ResourceLinkProps {
  icon: string;
  title: string;
  onPress: () => void;
}
const ResourceLink: React.FC<ResourceLinkProps> = ({
  icon,
  title,
  onPress,
}) => (
  <Pressable style={styles.resourceLink} onPress={onPress}>
    <MaterialIcons name={icon as any} size={20} color={Colors.light.primary} />
    <Text style={styles.resourceTitle}>{title}</Text>
    <MaterialIcons
      name="chevron-right"
      size={20}
      color={Colors.light.textSecondary}
    />
  </Pressable>
);
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: Colors.light.white,
    borderBottomColor: Colors.light.cardBorder,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 24,
    color: Colors.light.textPrimary,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: Colors.light.textSecondary,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 14,
    color: Colors.light.textPrimary,
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  contactSection: {
    marginBottom: 24,
  },
  contactOption: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.cardBackground,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderColor: Colors.light.cardBorder,
    borderWidth: 1,
  },
  contactContent: {
    marginLeft: 12,
    flex: 1,
  },
  contactTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 13,
    color: Colors.light.textPrimary,
  },
  contactValue: {
    fontFamily: "Poppins-Regular",
    fontSize: 11,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  faqSection: {
    marginBottom: 24,
  },
  faqItem: {
    backgroundColor: Colors.light.cardBackground,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderColor: Colors.light.cardBorder,
    borderWidth: 1,
  },
  faqItemExpanded: {
    paddingVertical: 16,
  },
  faqQuestionContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  faqQuestion: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 13,
    color: Colors.light.textPrimary,
    flex: 1,
  },
  faqAnswer: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginTop: 12,
    lineHeight: 18,
  },
  resourcesSection: {
    marginBottom: 24,
  },
  resourceLink: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.cardBackground,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderColor: Colors.light.cardBorder,
    borderWidth: 1,
  },
  resourceTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 13,
    color: Colors.light.textPrimary,
    marginLeft: 12,
    flex: 1,
  },
});
export default HelpPage;
