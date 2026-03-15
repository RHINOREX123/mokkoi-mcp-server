import type { DesignTokens, ScreenCategory, AppCategory } from "../types.js";

interface GenerateParams {
  name: string;
  category: ScreenCategory;
  description: string;
  components: string[];
  tokens: DesignTokens;
  appCategory?: AppCategory;
}

interface AppCategoryFlavor {
  dashboardMetrics: { label: string; value: string; change: string }[];
  dashboardTitle: string;
  dashboardSubtitle: string;
  listItems: { title: string; subtitle: string }[];
  profileStats: { label: string; value: string }[];
  quickActions: { icon: string; label: string }[];
  recentActivity: { title: string; description: string; time: string; icon: string }[];
  homeGreetingSuffix: string;
}

export class ScreenGenerator {
  generate(params: GenerateParams): string {
    const hint = `${params.name} ${params.description}`.toLowerCase();
    const app = params.appCategory;

    switch (params.category) {
      case "auth":
        if (/sign\s?up|register|create.account/.test(hint))
          return this.generateSignupScreen(params);
        return this.generateLoginScreen(params);
      case "settings":
        return this.generateSettingsScreen(params);
      case "profile":
        if (/social|tab|posts.?media/.test(hint) || app === "social")
          return this.generateSocialProfileScreen(params);
        return this.generateProfileScreen(params);
      case "dashboard":
        if (/home|feed/.test(hint)) return this.generateHomeScreen(params);
        if (/wallet|balance|fintech/.test(hint) || app === "finance")
          return this.generateWalletScreen(params);
        if (/activity|rings|fitness|streak|progress.?ring/.test(hint) || app === "health")
          return this.generateActivityRingsScreen(params);
        return this.generateDashboardScreen(params);
      case "list":
        if (/notif/.test(hint))
          return this.generateNotificationsScreen(params);
        if (/transaction|payment/.test(hint) || app === "finance")
          return this.generateTransactionHistoryScreen(params);
        if (/product|shop|catalog/.test(hint) || app === "ecommerce")
          return this.generateProductListingScreen(params);
        if (app === "health")
          return this.generateWorkoutTrackerScreen(params);
        if (app === "social")
          return this.generateUserFeedScreen(params);
        return this.generateListScreen(params);
      case "detail":
        if (/product|shop|ecommerce/.test(hint) || app === "ecommerce")
          return this.generateProductDetailScreen(params);
        return this.generateDetailScreen(params);
      case "form":
        return this.generateFormScreen(params);
      case "onboarding":
        return this.generateOnboardingScreen(params);
      default:
        if (/chat|messag/.test(hint)) return this.generateChatScreen(params);
        if (/search|discover|explore/.test(hint))
          return this.generateSearchScreen(params);
        if (/empty|no.?data|blank|placeholder/.test(hint))
          return this.generateEmptyStateScreen(params);
        if (/workout|exercise|training/.test(hint))
          return this.generateWorkoutTrackerScreen(params);
        if (/feed|timeline/.test(hint))
          return this.generateUserFeedScreen(params);
        if (/cart|checkout|basket/.test(hint))
          return this.generateCartScreen(params);
        if (/tab.?nav|tab.?bar|navigator|shell/.test(hint))
          return this.generateTabNavigatorScreen(params);
        if (/modal|sheet|bottom.?sheet|dialog/.test(hint))
          return this.generateBottomSheetScreen(params);
        if (/\berror\b|failure/.test(hint))
          return this.generateErrorScreen(params);
        if (/success|congratulat|completed/.test(hint))
          return this.generateSuccessScreen(params);
        if (/splash|loading|launch/.test(hint))
          return this.generateSplashScreen(params);
        return this.generateGenericScreen(params);
    }
  }

  private toPascalCase(name: string): string {
    return name
      .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ""))
      .replace(/^./, (c) => c.toUpperCase());
  }

  private getAppCategoryFlavor(appCategory?: AppCategory): AppCategoryFlavor | null {
    switch (appCategory) {
      case "health":
        return {
          dashboardMetrics: [
            { label: 'Steps Today', value: '8,432', change: '+18%' },
            { label: 'Calories Burned', value: '1,847', change: '+12%' },
            { label: 'Active Minutes', value: '64', change: '+25%' },
            { label: 'Workout Streak', value: '12 days', change: '+3' },
          ],
          dashboardTitle: 'Activity',
          dashboardSubtitle: 'Your fitness overview',
          listItems: [
            { title: 'Morning Run', subtitle: '5.2 km \u00b7 32 min \u00b7 420 cal' },
            { title: 'Strength Training', subtitle: 'Upper body \u00b7 45 min \u00b7 380 cal' },
            { title: 'Yoga Session', subtitle: 'Flexibility \u00b7 30 min \u00b7 150 cal' },
            { title: 'Cycling', subtitle: '12 km \u00b7 40 min \u00b7 510 cal' },
            { title: 'HIIT Workout', subtitle: 'Full body \u00b7 25 min \u00b7 340 cal' },
            { title: 'Swimming', subtitle: '1.5 km \u00b7 35 min \u00b7 450 cal' },
            { title: 'Evening Walk', subtitle: '3.1 km \u00b7 28 min \u00b7 180 cal' },
            { title: 'Meditation', subtitle: 'Mindfulness \u00b7 15 min \u00b7 20 cal' },
            { title: 'Stretching', subtitle: 'Recovery \u00b7 20 min \u00b7 60 cal' },
            { title: 'Dance Cardio', subtitle: 'Fun workout \u00b7 30 min \u00b7 290 cal' },
          ],
          profileStats: [
            { label: 'Workouts', value: '248' },
            { label: 'Streak', value: '12' },
            { label: 'Calories', value: '84K' },
          ],
          quickActions: [
            { icon: '\\uD83C\\uDFC3', label: 'Start Run' },
            { icon: '\\uD83D\\uDCAA', label: 'Workout' },
            { icon: '\\uD83C\\uDFAF', label: 'Goals' },
            { icon: '\\uD83D\\uDCC8', label: 'Progress' },
            { icon: '\\u2764\\uFE0F', label: 'Heart Rate' },
            { icon: '\\uD83E\\uDDD8', label: 'Meditate' },
          ],
          recentActivity: [
            { title: 'Workout completed', description: 'Morning run \u2014 5.2 km in 32 min', time: '2h ago', icon: '\\uD83C\\uDFC3' },
            { title: 'New personal best', description: 'Fastest 5K \u2014 28:45', time: '2h ago', icon: '\\uD83C\\uDFC6' },
            { title: 'Goal reached', description: '10,000 steps daily goal achieved', time: '5h ago', icon: '\\uD83C\\uDFAF' },
            { title: 'Streak milestone', description: '12-day workout streak!', time: '1d ago', icon: '\\uD83D\\uDD25' },
            { title: 'Weekly summary', description: '6 workouts, 2,840 cal burned', time: '2d ago', icon: '\\uD83D\\uDCCA' },
          ],
          homeGreetingSuffix: 'Ready to crush your goals today?',
        };
      case "finance":
        return {
          dashboardMetrics: [
            { label: 'Total Balance', value: '\\$24,831', change: '+3.2%' },
            { label: 'Monthly Spending', value: '\\$2,147', change: '-8%' },
            { label: 'Investments', value: '\\$12,450', change: '+5.1%' },
            { label: 'Savings Goal', value: '68%', change: '+12%' },
          ],
          dashboardTitle: 'Portfolio',
          dashboardSubtitle: 'Your financial overview',
          listItems: [
            { title: 'Grocery Store', subtitle: '-\\$84.32 \u00b7 Debit \u00b7 Today' },
            { title: 'Salary Deposit', subtitle: '+\\$4,200.00 \u00b7 Direct deposit' },
            { title: 'Netflix', subtitle: '-\\$15.99 \u00b7 Subscription \u00b7 Monthly' },
            { title: 'Transfer to Savings', subtitle: '-\\$500.00 \u00b7 Auto transfer' },
            { title: 'Electric Bill', subtitle: '-\\$127.50 \u00b7 Utility payment' },
            { title: 'Dividend Income', subtitle: '+\\$32.18 \u00b7 AAPL stock' },
            { title: 'Restaurant', subtitle: '-\\$45.80 \u00b7 Credit card' },
            { title: 'Freelance Payment', subtitle: '+\\$850.00 \u00b7 Bank transfer' },
            { title: 'Insurance', subtitle: '-\\$189.00 \u00b7 Auto debit' },
            { title: 'ATM Withdrawal', subtitle: '-\\$200.00 \u00b7 Cash' },
          ],
          profileStats: [
            { label: 'Net Worth', value: '\\$24.8K' },
            { label: 'Credit Score', value: '742' },
            { label: 'Accounts', value: '5' },
          ],
          quickActions: [
            { icon: '\\uD83D\\uDCB3', label: 'Pay' },
            { icon: '\\uD83D\\uDCB0', label: 'Transfer' },
            { icon: '\\uD83D\\uDCC8', label: 'Invest' },
            { icon: '\\uD83C\\uDFE6', label: 'Accounts' },
            { icon: '\\uD83D\\uDCB1', label: 'Exchange' },
            { icon: '\\uD83D\\uDCC4', label: 'Statements' },
          ],
          recentActivity: [
            { title: 'Payment sent', description: '\\$84.32 to Grocery Store', time: '1h ago', icon: '\\uD83D\\uDCB3' },
            { title: 'Salary received', description: '+\\$4,200.00 deposited', time: '3h ago', icon: '\\uD83D\\uDCB0' },
            { title: 'Investment update', description: 'AAPL up 2.3% today', time: '5h ago', icon: '\\uD83D\\uDCC8' },
            { title: 'Bill reminder', description: 'Electric bill due in 3 days', time: '1d ago', icon: '\\u26A1' },
            { title: 'Budget alert', description: 'Dining out 80% of monthly limit', time: '1d ago', icon: '\\u26A0\\uFE0F' },
          ],
          homeGreetingSuffix: 'Your finances are looking healthy.',
        };
      case "social":
        return {
          dashboardMetrics: [
            { label: 'Followers', value: '2,451', change: '+128' },
            { label: 'Posts', value: '342', change: '+5' },
            { label: 'Likes Today', value: '1.2K', change: '+32%' },
            { label: 'Stories Views', value: '856', change: '+15%' },
          ],
          dashboardTitle: 'Activity',
          dashboardSubtitle: 'Your social stats',
          listItems: [
            { title: 'Emma liked your photo', subtitle: 'Beach sunset \u00b7 2 min ago' },
            { title: 'Alex commented', subtitle: '"Great shot!" \u00b7 5 min ago' },
            { title: 'New follower: @designpro', subtitle: 'UI/UX Designer \u00b7 12 min ago' },
            { title: 'Your story was shared', subtitle: 'By @traveler_jane \u00b7 30 min ago' },
            { title: 'Tag in a post', subtitle: '@photocrew tagged you \u00b7 1h ago' },
            { title: 'Message from Maya', subtitle: '"Hey, are you free later?" \u00b7 2h ago' },
            { title: 'Your reel went viral', subtitle: '10K views in 3 hours \u00b7 3h ago' },
            { title: 'Group invite', subtitle: 'Photography Club \u00b7 5h ago' },
            { title: 'Live video ended', subtitle: '234 viewers \u00b7 Yesterday' },
            { title: 'Memory: 1 year ago', subtitle: 'Trip to Tokyo \u00b7 Yesterday' },
          ],
          profileStats: [
            { label: 'Posts', value: '342' },
            { label: 'Followers', value: '2.4K' },
            { label: 'Following', value: '891' },
          ],
          quickActions: [
            { icon: '\\uD83D\\uDCDD', label: 'New Post' },
            { icon: '\\uD83D\\uDCF7', label: 'Story' },
            { icon: '\\uD83D\\uDCAC', label: 'Messages' },
            { icon: '\\uD83D\\uDD0D', label: 'Explore' },
            { icon: '\\u2764\\uFE0F', label: 'Likes' },
            { icon: '\\uD83D\\uDC65', label: 'Friends' },
          ],
          recentActivity: [
            { title: 'New likes', description: '24 people liked your recent post', time: '5m ago', icon: '\\u2764\\uFE0F' },
            { title: 'Comment reply', description: 'Alex replied to your comment', time: '15m ago', icon: '\\uD83D\\uDCAC' },
            { title: 'Friend suggestion', description: 'You may know @artsy_sam', time: '1h ago', icon: '\\uD83D\\uDC64' },
            { title: 'Story mention', description: '@maya mentioned you in their story', time: '2h ago', icon: '\\uD83D\\uDCF7' },
            { title: 'Trending post', description: 'Your photo is trending in #sunset', time: '3h ago', icon: '\\uD83D\\uDD25' },
          ],
          homeGreetingSuffix: "Here\\'s what\\'s happening in your world.",
        };
      case "ecommerce":
        return {
          dashboardMetrics: [
            { label: 'Cart Items', value: '3', change: '' },
            { label: 'Wishlist', value: '12', change: '+2' },
            { label: 'Orders', value: '8', change: '' },
            { label: 'Reward Points', value: '2,450', change: '+120' },
          ],
          dashboardTitle: 'Shop',
          dashboardSubtitle: 'Your shopping summary',
          listItems: [
            { title: 'Wireless Headphones', subtitle: '\\$79.99 \u00b7 \u2605 4.8 \u00b7 Free shipping' },
            { title: 'Running Shoes', subtitle: '\\$129.00 \u00b7 \u2605 4.6 \u00b7 2 colors' },
            { title: 'Smart Watch', subtitle: '\\$249.99 \u00b7 \u2605 4.7 \u00b7 Best seller' },
            { title: 'Backpack', subtitle: '\\$59.99 \u00b7 \u2605 4.5 \u00b7 In stock' },
            { title: 'Sunglasses', subtitle: '\\$34.99 \u00b7 \u2605 4.3 \u00b7 50% off' },
            { title: 'Phone Case', subtitle: '\\$19.99 \u00b7 \u2605 4.9 \u00b7 Top rated' },
            { title: 'Water Bottle', subtitle: '\\$24.99 \u00b7 \u2605 4.7 \u00b7 Eco-friendly' },
            { title: 'Desk Lamp', subtitle: '\\$44.99 \u00b7 \u2605 4.4 \u00b7 LED' },
            { title: 'Notebook Set', subtitle: '\\$12.99 \u00b7 \u2605 4.6 \u00b7 3-pack' },
            { title: 'USB-C Cable', subtitle: '\\$9.99 \u00b7 \u2605 4.8 \u00b7 Fast charge' },
          ],
          profileStats: [
            { label: 'Orders', value: '23' },
            { label: 'Wishlist', value: '12' },
            { label: 'Reviews', value: '8' },
          ],
          quickActions: [
            { icon: '\\uD83D\\uDED2', label: 'Cart' },
            { icon: '\\u2764\\uFE0F', label: 'Wishlist' },
            { icon: '\\uD83D\\uDCE6', label: 'Orders' },
            { icon: '\\uD83C\\uDF81', label: 'Deals' },
            { icon: '\\uD83C\\uDF1F', label: 'Rewards' },
            { icon: '\\uD83D\\uDD0D', label: 'Search' },
          ],
          recentActivity: [
            { title: 'Order shipped', description: 'Wireless Headphones \u2014 arriving Thursday', time: '1h ago', icon: '\\uD83D\\uDCE6' },
            { title: 'Price drop', description: 'Smart Watch now \\$199.99 (-20%)', time: '3h ago', icon: '\\uD83D\\uDCB0' },
            { title: 'Back in stock', description: 'Running Shoes \u2014 your size available', time: '5h ago', icon: '\\u2705' },
            { title: 'Review reminder', description: 'Rate your recent purchase', time: '1d ago', icon: '\\u2B50' },
            { title: 'Flash sale', description: '40% off electronics \u2014 ends tonight', time: '1d ago', icon: '\\u26A1' },
          ],
          homeGreetingSuffix: "Check out today\\'s deals.",
        };
      default:
        return null;
    }
  }

  // ── Login / Auth Screen ──────────────────────────────────────────────

  private generateLoginScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Authentication screen"}
 * Generated by Mokkoi
 */
const ${name} = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      // TODO: Implement authentication logic
      console.log('Login:', { email, password });
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to your account</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor="${t.textSecondary}"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="${t.textSecondary}"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          <TouchableOpacity style={styles.forgotButton}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.loginButton, loading && styles.loginButtonDisabled]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.8}
          >
            <Text style={styles.loginButtonText}>
              {loading ? 'Signing In...' : 'Sign In'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity>
            <Text style={styles.footerLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '${t.background}',
  },
  keyboardView: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '${t.text}',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '${t.textSecondary}',
  },
  form: {
    gap: 16,
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '${t.text}',
  },
  input: {
    backgroundColor: '${t.surface}',
    borderWidth: 1,
    borderColor: '${t.border}',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '${t.text}',
  },
  forgotButton: {
    alignSelf: 'flex-end',
  },
  forgotText: {
    fontSize: 14,
    color: '${t.accent}',
    fontWeight: '500',
  },
  loginButton: {
    backgroundColor: '${t.primary}',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 32,
  },
  footerText: {
    fontSize: 14,
    color: '${t.textSecondary}',
  },
  footerLink: {
    fontSize: 14,
    color: '${t.primary}',
    fontWeight: '600',
  },
});

export default ${name};
`;
  }

  // ── Signup / Register Screen ────────────────────────────────────────

  private generateSignupScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Account registration screen"}
 * Generated by Mokkoi
 */
const ${name} = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Full name is required';
    if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email))
      next.email = 'Enter a valid email address';
    if (password.length < 8)
      next.password = 'Password must be at least 8 characters';
    if (password !== confirmPassword)
      next.confirmPassword = 'Passwords do not match';
    if (!termsAccepted) next.terms = 'You must accept the terms';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSignup = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      // TODO: Implement registration logic
      console.log('Signup:', { fullName, email });
    } catch (error) {
      console.error('Signup failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title} accessibilityRole="header">
              Create Account
            </Text>
            <Text style={styles.subtitle}>Sign up to get started</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={[styles.input, errors.fullName ? styles.inputError : undefined]}
                placeholder="John Doe"
                placeholderTextColor="${t.textSecondary}"
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
                autoComplete="name"
                accessibilityLabel="Full name"
                accessibilityHint="Enter your first and last name"
              />
              {errors.fullName && (
                <Text style={styles.errorText} accessibilityRole="alert">
                  {errors.fullName}
                </Text>
              )}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={[styles.input, errors.email ? styles.inputError : undefined]}
                placeholder="you@example.com"
                placeholderTextColor="${t.textSecondary}"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                accessibilityLabel="Email address"
                accessibilityHint="Enter your email address"
              />
              {errors.email && (
                <Text style={styles.errorText} accessibilityRole="alert">
                  {errors.email}
                </Text>
              )}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={[styles.input, errors.password ? styles.inputError : undefined]}
                placeholder="Minimum 8 characters"
                placeholderTextColor="${t.textSecondary}"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoComplete="new-password"
                accessibilityLabel="Password"
                accessibilityHint="Create a password with at least 8 characters"
              />
              {errors.password && (
                <Text style={styles.errorText} accessibilityRole="alert">
                  {errors.password}
                </Text>
              )}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Confirm Password</Text>
              <TextInput
                style={[styles.input, errors.confirmPassword ? styles.inputError : undefined]}
                placeholder="Re-enter your password"
                placeholderTextColor="${t.textSecondary}"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                autoComplete="new-password"
                accessibilityLabel="Confirm password"
                accessibilityHint="Re-enter the same password to confirm"
              />
              {errors.confirmPassword && (
                <Text style={styles.errorText} accessibilityRole="alert">
                  {errors.confirmPassword}
                </Text>
              )}
            </View>

            <TouchableOpacity
              style={styles.termsRow}
              onPress={() => setTermsAccepted(!termsAccepted)}
              activeOpacity={0.7}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: termsAccepted }}
              accessibilityLabel="Accept terms and conditions"
            >
              <View style={[styles.checkbox, termsAccepted && styles.checkboxChecked]}>
                {termsAccepted && <Text style={styles.checkmark}>\\u2713</Text>}
              </View>
              <Text style={styles.termsText}>
                I agree to the{' '}
                <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
                <Text style={styles.termsLink}>Privacy Policy</Text>
              </Text>
            </TouchableOpacity>
            {errors.terms && (
              <Text style={styles.errorText} accessibilityRole="alert">
                {errors.terms}
              </Text>
            )}

            <TouchableOpacity
              style={[styles.signupButton, loading && styles.signupButtonDisabled]}
              onPress={handleSignup}
              disabled={loading}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel={loading ? 'Creating account' : 'Create account'}
              accessibilityState={{ disabled: loading }}
            >
              <Text style={styles.signupButtonText}>
                {loading ? 'Creating Account...' : 'Create Account'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity accessibilityRole="link">
              <Text style={styles.footerLink}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '${t.background}',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '${t.text}',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '${t.textSecondary}',
  },
  form: {
    gap: 16,
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '${t.text}',
  },
  input: {
    backgroundColor: '${t.surface}',
    borderWidth: 1,
    borderColor: '${t.border}',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '${t.text}',
  },
  inputError: {
    borderColor: '${t.error}',
  },
  errorText: {
    fontSize: 13,
    color: '${t.error}',
    marginTop: 2,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 4,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '${t.border}',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '${t.primary}',
    borderColor: '${t.primary}',
  },
  checkmark: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  termsText: {
    flex: 1,
    fontSize: 14,
    color: '${t.textSecondary}',
    lineHeight: 20,
  },
  termsLink: {
    color: '${t.accent}',
    fontWeight: '500',
  },
  signupButton: {
    backgroundColor: '${t.primary}',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  signupButtonDisabled: {
    opacity: 0.6,
  },
  signupButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 32,
  },
  footerText: {
    fontSize: 14,
    color: '${t.textSecondary}',
  },
  footerLink: {
    fontSize: 14,
    color: '${t.primary}',
    fontWeight: '600',
  },
});

export default ${name};
`;
  }

  // ── Settings Screen ──────────────────────────────────────────────────

  private generateSettingsScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  Switch,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Application settings"}
 * Generated by Mokkoi
 */
interface SettingItemProps {
  label: string;
  subtitle?: string;
  type: 'toggle' | 'navigation' | 'button';
  value?: boolean;
  onToggle?: (value: boolean) => void;
  onPress?: () => void;
  destructive?: boolean;
}

const SettingItem = ({
  label,
  subtitle,
  type,
  value,
  onToggle,
  onPress,
  destructive,
}: SettingItemProps) => (
  <TouchableOpacity
    style={styles.settingItem}
    onPress={type === 'toggle' ? undefined : onPress}
    activeOpacity={type === 'toggle' ? 1 : 0.7}
  >
    <View style={styles.settingContent}>
      <Text style={[styles.settingLabel, destructive && styles.destructiveText]}>
        {label}
      </Text>
      {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
    </View>
    {type === 'toggle' && (
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: '${t.border}', true: '${t.primary}' }}
        thumbColor="#FFFFFF"
      />
    )}
    {type === 'navigation' && <Text style={styles.chevron}>\\u203A</Text>}
  </TouchableOpacity>
);

const ${name} = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [biometrics, setBiometrics] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.screenTitle}>Settings</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.sectionContent}>
            <SettingItem
              label="Push Notifications"
              subtitle="Receive alerts and updates"
              type="toggle"
              value={notifications}
              onToggle={setNotifications}
            />
            <SettingItem
              label="Dark Mode"
              subtitle="Use dark color theme"
              type="toggle"
              value={darkMode}
              onToggle={setDarkMode}
            />
            <SettingItem
              label="Biometric Login"
              subtitle="Use Face ID or fingerprint"
              type="toggle"
              value={biometrics}
              onToggle={setBiometrics}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.sectionContent}>
            <SettingItem label="Edit Profile" type="navigation" onPress={() => {}} />
            <SettingItem label="Change Password" type="navigation" onPress={() => {}} />
            <SettingItem label="Privacy" type="navigation" onPress={() => {}} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <View style={styles.sectionContent}>
            <SettingItem label="Help Center" type="navigation" onPress={() => {}} />
            <SettingItem label="Terms of Service" type="navigation" onPress={() => {}} />
            <SettingItem label="Privacy Policy" type="navigation" onPress={() => {}} />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionContent}>
            <SettingItem label="Sign Out" type="button" destructive onPress={() => {}} />
          </View>
        </View>

        <Text style={styles.version}>Version 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '${t.background}',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  screenTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '${t.text}',
    marginTop: 16,
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '${t.textSecondary}',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  sectionContent: {
    backgroundColor: '${t.surface}',
    borderRadius: 16,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '${t.border}',
  },
  settingContent: {
    flex: 1,
    marginRight: 12,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '${t.text}',
  },
  settingSubtitle: {
    fontSize: 13,
    color: '${t.textSecondary}',
    marginTop: 2,
  },
  destructiveText: {
    color: '${t.error}',
  },
  chevron: {
    fontSize: 22,
    color: '${t.textSecondary}',
    fontWeight: '300',
  },
  version: {
    textAlign: 'center',
    fontSize: 13,
    color: '${t.textSecondary}',
    marginTop: 8,
  },
});

export default ${name};
`;
  }

  // ── Profile Screen ───────────────────────────────────────────────────

  private generateProfileScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;
    const flavor = this.getAppCategoryFlavor(p.appCategory);
    const profileStats = flavor?.profileStats ?? [
      { label: 'Posts', value: '128' },
      { label: 'Followers', value: '1.2K' },
      { label: 'Following', value: '340' },
    ];
    const profileStatsJson = JSON.stringify(profileStats);

    return `import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "User profile screen"}
 * Generated by Mokkoi
 */
const ${name} = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>JD</Text>
          </View>
          <Text style={styles.userName}>John Doe</Text>
          <Text style={styles.userEmail}>john@example.com</Text>
        </View>

        <View style={styles.statsRow}>
          {(${profileStatsJson} as { label: string; value: string }[]).map((stat, i) => (
            <View key={i} style={styles.statItem}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollView: { flex: 1 },
  scrollContent: { alignItems: 'center', paddingVertical: 32, paddingHorizontal: 20 },
  avatarContainer: { alignItems: 'center', marginBottom: 24 },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '${t.primary}',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarText: { fontSize: 32, fontWeight: '700', color: '#FFFFFF' },
  userName: { fontSize: 24, fontWeight: '700', color: '${t.text}' },
  userEmail: { fontSize: 14, color: '${t.textSecondary}', marginTop: 4 },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '${t.surface}',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 16,
    width: '100%',
    marginBottom: 24,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '700', color: '${t.text}' },
  statLabel: { fontSize: 13, color: '${t.textSecondary}', marginTop: 4 },
  editButton: {
    backgroundColor: '${t.surface}',
    borderWidth: 1,
    borderColor: '${t.primary}',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 32,
    width: '100%',
    alignItems: 'center',
  },
  editButtonText: { fontSize: 16, fontWeight: '600', color: '${t.primary}' },
});

export default ${name};
`;
  }

  // ── Dashboard Screen ─────────────────────────────────────────────────

  private generateDashboardScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;
    const flavor = this.getAppCategoryFlavor(p.appCategory);
    const metrics = flavor?.dashboardMetrics ?? [
      { label: 'Total Users', value: '2,451', change: '+12%' },
      { label: 'Revenue', value: '\\$18.2K', change: '+8%' },
      { label: 'Active Now', value: '342', change: '+5%' },
      { label: 'Conversion', value: '3.6%', change: '-2%' },
    ];
    const title = flavor?.dashboardTitle ?? 'Dashboard';
    const subtitle = p.description || flavor?.dashboardSubtitle || 'Overview of key metrics';

    return `import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${subtitle}
 * Generated by Mokkoi
 */
const ${name} = () => {
  const metrics = ${JSON.stringify(metrics, null, 4).replace(/\n/g, '\n  ')};

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.screenTitle}>${title}</Text>
        <Text style={styles.subtitle}>${subtitle}</Text>

        <View style={styles.grid}>
          {metrics.map((m, i) => (
            <View key={i} style={styles.card}>
              <Text style={styles.cardLabel}>{m.label}</Text>
              <Text style={styles.cardValue}>{m.value}</Text>
              <Text style={[styles.cardChange, m.change.startsWith('-') && styles.negative]}>
                {m.change}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}', marginTop: 16 },
  subtitle: { fontSize: 15, color: '${t.textSecondary}', marginTop: 4, marginBottom: 24 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: {
    backgroundColor: '${t.surface}',
    borderRadius: 16,
    padding: 20,
    width: '48%',
    flexGrow: 1,
  },
  cardLabel: { fontSize: 13, color: '${t.textSecondary}', marginBottom: 8 },
  cardValue: { fontSize: 24, fontWeight: '700', color: '${t.text}' },
  cardChange: { fontSize: 13, fontWeight: '600', color: '${t.success}', marginTop: 8 },
  negative: { color: '${t.error}' },
});

export default ${name};
`;
  }

  // ── Home Screen ────────────────────────────────────────────────────

  private generateHomeScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;
    const flavor = this.getAppCategoryFlavor(p.appCategory);
    const colors = [t.primary, t.accent, t.success, t.textSecondary, t.primary, t.error];
    const quickActions = (flavor?.quickActions ?? [
      { icon: '\\u2B50', label: 'Favorites' },
      { icon: '\\uD83D\\uDCC1', label: 'Files' },
      { icon: '\\uD83D\\uDCCA', label: 'Stats' },
      { icon: '\\u2699\\uFE0F', label: 'Settings' },
      { icon: '\\uD83D\\uDC64', label: 'Profile' },
      { icon: '\\uD83D\\uDD14', label: 'Alerts' },
    ]).map((a, i) => ({ id: String(i + 1), ...a, color: colors[i % colors.length] }));
    const recentActivity = (flavor?.recentActivity ?? [
      { title: 'Project updated', description: 'Dashboard design was modified', time: '2m ago', icon: '\\uD83D\\uDCC4' },
      { title: 'New comment', description: 'Sarah left feedback on your post', time: '15m ago', icon: '\\uD83D\\uDCAC' },
      { title: 'Task completed', description: 'Sprint review checklist finished', time: '1h ago', icon: '\\u2705' },
      { title: 'Invitation', description: 'You were added to Team Alpha', time: '3h ago', icon: '\\uD83D\\uDC65' },
      { title: 'Payment received', description: 'Invoice #1042 was paid', time: '5h ago', icon: '\\uD83D\\uDCB3' },
    ]).map((a, i) => ({ id: String(i + 1), ...a }));
    const greetingSuffix = flavor?.homeGreetingSuffix ?? '';
    const quickActionsJson = JSON.stringify(quickActions, null, 2);
    const recentActivityJson = JSON.stringify(recentActivity, null, 2);

    return `import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Home screen with greeting, quick actions, and recent activity"}
 * Generated by Mokkoi
 */
interface QuickAction {
  id: string;
  icon: string;
  label: string;
  color: string;
}

interface ActivityItem {
  id: string;
  title: string;
  description: string;
  time: string;
  icon: string;
}

const QUICK_ACTIONS: QuickAction[] = ${quickActionsJson};

const RECENT_ACTIVITY: ActivityItem[] = ${recentActivityJson};

const ${name} = () => {
  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const renderQuickAction = ({ item }: { item: QuickAction }) => (
    <TouchableOpacity
      style={styles.actionCard}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={item.label}
    >
      <View style={[styles.actionIcon, { backgroundColor: item.color + '1A' }]}>
        <Text style={styles.actionEmoji}>{item.icon}</Text>
      </View>
      <Text style={styles.actionLabel} numberOfLines={1}>{item.label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting} accessibilityRole="header">
              {greeting()} \\uD83D\\uDC4B
            </Text>
            <Text style={styles.userName}>John</Text>${greetingSuffix ? `\n            <Text style={styles.greetingSuffix}>${greetingSuffix}</Text>` : ''}
          </View>
          <TouchableOpacity
            style={styles.avatarButton}
            accessibilityRole="button"
            accessibilityLabel="Open profile"
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>J</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <FlatList
            data={QUICK_ACTIONS}
            renderItem={renderQuickAction}
            keyExtractor={(item) => item.id}
            numColumns={3}
            scrollEnabled={false}
            columnWrapperStyle={styles.actionRow}
            contentContainerStyle={styles.actionsGrid}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <TouchableOpacity accessibilityRole="button" accessibilityLabel="View all activity">
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          {RECENT_ACTIVITY.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.activityItem}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel={\`\${item.title}: \${item.description}, \${item.time}\`}
            >
              <View style={styles.activityIcon}>
                <Text style={styles.activityEmoji}>{item.icon}</Text>
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>{item.title}</Text>
                <Text style={styles.activityDescription} numberOfLines={1}>
                  {item.description}
                </Text>
              </View>
              <Text style={styles.activityTime}>{item.time}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '${t.background}',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 28,
  },
  greeting: {
    fontSize: 16,
    color: '${t.textSecondary}',
  },
  userName: {
    fontSize: 28,
    fontWeight: '700',
    color: '${t.text}',
    marginTop: 4,
  },
  greetingSuffix: {
    fontSize: 14,
    color: '${t.textSecondary}',
    marginTop: 4,
  },
  avatarButton: {
    padding: 2,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '${t.primary}',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  section: {
    marginBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '${t.text}',
    marginBottom: 14,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
    color: '${t.accent}',
    marginBottom: 14,
  },
  actionsGrid: {
    gap: 12,
  },
  actionRow: {
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '${t.surface}',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    gap: 10,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionEmoji: {
    fontSize: 22,
  },
  actionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '${t.text}',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '${t.surface}',
    borderRadius: 14,
    padding: 14,
    marginBottom: 8,
  },
  activityIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '${t.background}',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityEmoji: {
    fontSize: 18,
  },
  activityContent: {
    flex: 1,
    marginLeft: 12,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '${t.text}',
  },
  activityDescription: {
    fontSize: 13,
    color: '${t.textSecondary}',
    marginTop: 2,
  },
  activityTime: {
    fontSize: 12,
    color: '${t.textSecondary}',
    marginLeft: 8,
  },
});

export default ${name};
`;
  }

  // ── List Screen ──────────────────────────────────────────────────────

  private generateListScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;
    const flavor = this.getAppCategoryFlavor(p.appCategory);
    let sampleDataCode: string;
    if (flavor) {
      const items = flavor.listItems.map((item, i) => ({
        id: String(i + 1),
        title: item.title,
        subtitle: item.subtitle,
      }));
      sampleDataCode = `const SAMPLE_DATA: ListItem[] = ${JSON.stringify(items, null, 2)};`;
    } else {
      sampleDataCode = "const SAMPLE_DATA: ListItem[] = Array.from({ length: 10 }, (_, i) => ({\n  id: String(i + 1),\n  title: `Item ${String.fromCharCode(36)}{i + 1}`,\n  subtitle: 'Tap to view details',\n}));";
    }

    return `import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "List view screen"}
 * Generated by Mokkoi
 */
interface ListItem {
  id: string;
  title: string;
  subtitle: string;
}

${sampleDataCode}

const ${name} = () => {
  const renderItem = ({ item }: { item: ListItem }) => (
    <TouchableOpacity style={styles.listItem} activeOpacity={0.7}>
      <View style={styles.itemIcon}>
        <Text style={styles.itemIconText}>{item.title[0]}</Text>
      </View>
      <View style={styles.itemContent}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
      </View>
      <Text style={styles.chevron}>\\u203A</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <Text style={styles.screenTitle}>${name}</Text>
      <FlatList
        data={SAMPLE_DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  screenTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '${t.text}',
    paddingHorizontal: 20,
    marginTop: 16,
    marginBottom: 16,
  },
  listContent: { paddingHorizontal: 20, paddingBottom: 40 },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '${t.surface}',
    borderRadius: 12,
    padding: 16,
  },
  itemIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '${t.primary}',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemIconText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  itemContent: { flex: 1, marginLeft: 12 },
  itemTitle: { fontSize: 16, fontWeight: '600', color: '${t.text}' },
  itemSubtitle: { fontSize: 13, color: '${t.textSecondary}', marginTop: 2 },
  chevron: { fontSize: 22, color: '${t.textSecondary}' },
  separator: { height: 8 },
});

export default ${name};
`;
  }

  // ── Chat Screen ────────────────────────────────────────────────────

  private generateChatScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Chat conversation screen with message bubbles and input"}
 * Generated by Mokkoi
 */
interface Message {
  id: string;
  text: string;
  sender: 'me' | 'other';
  timestamp: string;
}

const SAMPLE_MESSAGES: Message[] = [
  { id: '1', text: 'Hey! How are you doing?', sender: 'other', timestamp: '10:30 AM' },
  { id: '2', text: "I'm great, thanks! Just finished the new design.", sender: 'me', timestamp: '10:31 AM' },
  { id: '3', text: 'That sounds awesome! Can you share it?', sender: 'other', timestamp: '10:32 AM' },
  { id: '4', text: "Sure, I'll send it over in a minute \\uD83D\\uDC4D", sender: 'me', timestamp: '10:33 AM' },
  { id: '5', text: 'Take your time, no rush!', sender: 'other', timestamp: '10:33 AM' },
  { id: '6', text: 'By the way, the team meeting is at 3 PM today.', sender: 'other', timestamp: '10:35 AM' },
  { id: '7', text: 'Got it, thanks for the reminder!', sender: 'me', timestamp: '10:36 AM' },
];

const ${name} = () => {
  const [messages, setMessages] = useState<Message[]>(SAMPLE_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const flatListRef = useRef<FlatList<Message>>(null);

  const handleSend = () => {
    if (!inputText.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      sender: 'me',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, newMessage]);
    setInputText('');
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const renderMessage = ({ item, index }: { item: Message; index: number }) => {
    const isMe = item.sender === 'me';
    const showTimestamp =
      index === messages.length - 1 ||
      messages[index + 1]?.sender !== item.sender;

    return (
      <View
        style={[styles.messageRow, isMe && styles.messageRowMe]}
        accessibilityRole="text"
        accessibilityLabel={\`\${isMe ? 'You' : 'Contact'} said: \${item.text}, at \${item.timestamp}\`}
      >
        {!isMe && (
          <View style={styles.messageBubbleAvatar}>
            <Text style={styles.messageBubbleAvatarText}>S</Text>
          </View>
        )}
        <View style={styles.messageColumn}>
          <View style={[styles.messageBubble, isMe ? styles.bubbleMe : styles.bubbleOther]}>
            <Text style={[styles.messageText, isMe ? styles.messageTextMe : styles.messageTextOther]}>
              {item.text}
            </Text>
          </View>
          {showTimestamp && (
            <Text style={[styles.timestamp, isMe && styles.timestampMe]}>
              {item.timestamp}
            </Text>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />

      <View style={styles.chatHeader}>
        <TouchableOpacity
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text style={styles.backIcon}>\\u2039</Text>
        </TouchableOpacity>
        <View style={styles.headerAvatar}>
          <Text style={styles.headerAvatarText}>S</Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>Sarah</Text>
          <Text style={styles.headerStatus}>Online</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messagesList}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
        />

        {isTyping && (
          <View style={styles.typingContainer} accessibilityLabel="Contact is typing" accessibilityRole="text">
            <View style={styles.typingBubble}>
              <View style={styles.typingDots}>
                <View style={[styles.typingDot, styles.typingDot1]} />
                <View style={[styles.typingDot, styles.typingDot2]} />
                <View style={[styles.typingDot, styles.typingDot3]} />
              </View>
            </View>
          </View>
        )}

        <View style={styles.inputBar}>
          <TouchableOpacity
            style={styles.attachButton}
            accessibilityRole="button"
            accessibilityLabel="Attach file"
          >
            <Text style={styles.attachIcon}>+</Text>
          </TouchableOpacity>
          <TextInput
            style={styles.textInput}
            placeholder="Type a message..."
            placeholderTextColor="${t.textSecondary}"
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={1000}
            accessibilityLabel="Message input"
            accessibilityHint="Type your message and press send"
          />
          <TouchableOpacity
            style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
            onPress={handleSend}
            disabled={!inputText.trim()}
            accessibilityRole="button"
            accessibilityLabel="Send message"
            accessibilityState={{ disabled: !inputText.trim() }}
          >
            <Text style={styles.sendIcon}>\\u2191</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '${t.background}',
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '${t.border}',
  },
  backButton: {
    padding: 4,
    marginRight: 8,
  },
  backIcon: {
    fontSize: 32,
    color: '${t.primary}',
    fontWeight: '300',
    lineHeight: 32,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '${t.accent}',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerAvatarText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerInfo: {
    marginLeft: 12,
  },
  headerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '${t.text}',
  },
  headerStatus: {
    fontSize: 13,
    color: '${t.success}',
    marginTop: 1,
  },
  keyboardView: {
    flex: 1,
  },
  messagesList: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 4,
    alignItems: 'flex-end',
  },
  messageRowMe: {
    justifyContent: 'flex-end',
  },
  messageBubbleAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '${t.accent}',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  messageBubbleAvatarText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  messageColumn: {
    maxWidth: '75%',
  },
  messageBubble: {
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  bubbleMe: {
    backgroundColor: '${t.primary}',
    borderBottomRightRadius: 4,
  },
  bubbleOther: {
    backgroundColor: '${t.surface}',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 21,
  },
  messageTextMe: {
    color: '#FFFFFF',
  },
  messageTextOther: {
    color: '${t.text}',
  },
  timestamp: {
    fontSize: 11,
    color: '${t.textSecondary}',
    marginTop: 4,
    marginBottom: 8,
    marginLeft: 4,
  },
  timestampMe: {
    textAlign: 'right',
    marginRight: 4,
    marginLeft: 0,
  },
  typingContainer: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  typingBubble: {
    backgroundColor: '${t.surface}',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignSelf: 'flex-start',
  },
  typingDots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '${t.textSecondary}',
  },
  typingDot1: {
    opacity: 0.4,
  },
  typingDot2: {
    opacity: 0.6,
  },
  typingDot3: {
    opacity: 0.8,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '${t.border}',
    gap: 8,
  },
  attachButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '${t.surface}',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  attachIcon: {
    fontSize: 22,
    color: '${t.textSecondary}',
    fontWeight: '300',
  },
  textInput: {
    flex: 1,
    backgroundColor: '${t.surface}',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
    fontSize: 15,
    color: '${t.text}',
    maxHeight: 100,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '${t.primary}',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  sendButtonDisabled: {
    backgroundColor: '${t.border}',
  },
  sendIcon: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '700',
  },
});

export default ${name};
`;
  }

  // ── Search Screen ─────────────────────────────────────────────────

  private generateSearchScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  FlatList,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Search screen with recent searches, trending, and results"}
 * Generated by Mokkoi
 */
interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

const RECENT_SEARCHES = ['React Native', 'Design tokens', 'Dark mode', 'Animations'];

const TRENDING = [
  { id: '1', tag: 'UI Design', count: '12.5K' },
  { id: '2', tag: 'Mobile Dev', count: '8.3K' },
  { id: '3', tag: 'Typography', count: '6.1K' },
  { id: '4', tag: 'Color Theory', count: '4.7K' },
  { id: '5', tag: 'Accessibility', count: '3.9K' },
];

const SAMPLE_RESULTS: SearchResult[] = [
  { id: '1', title: 'Getting Started Guide', subtitle: 'Learn the basics', image: '\\uD83D\\uDCD8' },
  { id: '2', title: 'Component Library', subtitle: '50+ components', image: '\\uD83E\\uDDE9' },
  { id: '3', title: 'Design System', subtitle: 'Tokens & patterns', image: '\\uD83C\\uDFA8' },
  { id: '4', title: 'Best Practices', subtitle: 'Tips & tricks', image: '\\uD83D\\uDCA1' },
  { id: '5', title: 'Advanced Layouts', subtitle: 'Complex UI patterns', image: '\\uD83D\\uDCD0' },
  { id: '6', title: 'Performance', subtitle: 'Optimization guide', image: '\\u26A1' },
];

const ${name} = () => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const hasQuery = query.trim().length > 0;

  const filteredResults = hasQuery
    ? SAMPLE_RESULTS.filter(
        (r) =>
          r.title.toLowerCase().includes(query.toLowerCase()) ||
          r.subtitle.toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  const renderResultItem = ({ item }: { item: SearchResult }) => (
    <TouchableOpacity
      style={styles.resultCard}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={\`\${item.title}, \${item.subtitle}\`}
    >
      <View style={styles.resultImage}>
        <Text style={styles.resultEmoji}>{item.image}</Text>
      </View>
      <View style={styles.resultInfo}>
        <Text style={styles.resultTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.resultSubtitle} numberOfLines={1}>{item.subtitle}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />

      <View style={styles.searchBarContainer}>
        <View style={[styles.searchBar, isFocused && styles.searchBarFocused]}>
          <Text style={styles.searchIcon}>\\uD83D\\uDD0D</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search anything..."
            placeholderTextColor="${t.textSecondary}"
            value={query}
            onChangeText={setQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            autoCorrect={false}
            returnKeyType="search"
            accessibilityLabel="Search input"
            accessibilityHint="Type to search"
          />
          {hasQuery && (
            <TouchableOpacity
              onPress={() => setQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Text style={styles.clearIcon}>\\u2715</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {hasQuery ? (
        <FlatList
          data={filteredResults}
          renderItem={renderResultItem}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.resultsRow}
          contentContainerStyle={styles.resultsContainer}
          ListEmptyComponent={
            <View style={styles.emptyResults}>
              <Text style={styles.emptyEmoji}>\\uD83D\\uDD0E</Text>
              <Text style={styles.emptyTitle}>No results found</Text>
              <Text style={styles.emptySubtitle}>Try a different search term</Text>
            </View>
          }
        />
      ) : (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Searches</Text>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Clear recent searches"
              >
                <Text style={styles.clearAll}>Clear</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.recentList}>
              {RECENT_SEARCHES.map((term, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.recentItem}
                  onPress={() => setQuery(term)}
                  accessibilityRole="button"
                  accessibilityLabel={\`Search for \${term}\`}
                >
                  <Text style={styles.recentIcon}>\\uD83D\\uDD53</Text>
                  <Text style={styles.recentText}>{term}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Trending</Text>
            {TRENDING.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.trendingItem}
                onPress={() => setQuery(item.tag)}
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityLabel={\`Trending: \${item.tag}, \${item.count} posts\`}
              >
                <View style={styles.trendingRank}>
                  <Text style={styles.trendingRankText}>{item.id}</Text>
                </View>
                <Text style={styles.trendingTag}>{item.tag}</Text>
                <Text style={styles.trendingCount}>{item.count}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '${t.background}',
  },
  searchBarContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '${t.surface}',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 48,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  searchBarFocused: {
    borderColor: '${t.primary}',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '${t.text}',
    paddingVertical: 0,
  },
  clearIcon: {
    fontSize: 14,
    color: '${t.textSecondary}',
    padding: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '${t.text}',
    marginBottom: 12,
  },
  clearAll: {
    fontSize: 14,
    fontWeight: '500',
    color: '${t.accent}',
    marginBottom: 12,
  },
  recentList: {
    gap: 4,
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 12,
  },
  recentIcon: {
    fontSize: 16,
  },
  recentText: {
    fontSize: 15,
    color: '${t.text}',
  },
  trendingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '${t.border}',
  },
  trendingRank: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '${t.surface}',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  trendingRankText: {
    fontSize: 13,
    fontWeight: '700',
    color: '${t.textSecondary}',
  },
  trendingTag: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '${t.text}',
  },
  trendingCount: {
    fontSize: 13,
    color: '${t.textSecondary}',
  },
  resultsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 12,
  },
  resultsRow: {
    gap: 12,
  },
  resultCard: {
    flex: 1,
    backgroundColor: '${t.surface}',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    gap: 12,
  },
  resultImage: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '${t.background}',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultEmoji: {
    fontSize: 26,
  },
  resultInfo: {
    alignItems: 'center',
  },
  resultTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '${t.text}',
    textAlign: 'center',
  },
  resultSubtitle: {
    fontSize: 12,
    color: '${t.textSecondary}',
    marginTop: 2,
    textAlign: 'center',
  },
  emptyResults: {
    alignItems: 'center',
    paddingTop: 80,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '${t.text}',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '${t.textSecondary}',
    marginTop: 4,
  },
});

export default ${name};
`;
  }

  // ── Notifications Screen ──────────────────────────────────────────

  private generateNotificationsScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  FlatList,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Notifications screen with read/unread states and timestamps"}
 * Generated by Mokkoi
 */
interface Notification {
  id: string;
  icon: string;
  iconColor: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    icon: '\\uD83D\\uDCAC',
    iconColor: '${t.primary}',
    title: 'New message',
    body: 'Sarah sent you a message: "Can we discuss the project?"',
    time: '2m ago',
    read: false,
  },
  {
    id: '2',
    icon: '\\u2764\\uFE0F',
    iconColor: '${t.error}',
    title: 'Post liked',
    body: 'Alex and 5 others liked your photo',
    time: '15m ago',
    read: false,
  },
  {
    id: '3',
    icon: '\\uD83D\\uDC65',
    iconColor: '${t.accent}',
    title: 'New follower',
    body: 'Jordan started following you',
    time: '1h ago',
    read: false,
  },
  {
    id: '4',
    icon: '\\uD83D\\uDD14',
    iconColor: '${t.primary}',
    title: 'Reminder',
    body: 'Team standup in 30 minutes',
    time: '2h ago',
    read: true,
  },
  {
    id: '5',
    icon: '\\u2705',
    iconColor: '${t.success}',
    title: 'Task completed',
    body: 'Design review was approved by the team lead',
    time: '3h ago',
    read: true,
  },
  {
    id: '6',
    icon: '\\uD83C\\uDF89',
    iconColor: '${t.accent}',
    title: 'Achievement unlocked',
    body: 'You completed your 100th task!',
    time: '1d ago',
    read: true,
  },
  {
    id: '7',
    icon: '\\uD83D\\uDCE6',
    iconColor: '${t.primary}',
    title: 'Update available',
    body: 'A new version of the app is ready to install',
    time: '2d ago',
    read: true,
  },
];

const ${name} = () => {
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const displayed = filter === 'unread'
    ? notifications.filter((n) => !n.read)
    : notifications;

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const renderNotification = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      style={[styles.notifCard, !item.read && styles.notifCardUnread]}
      onPress={() => markAsRead(item.id)}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={\`\${item.read ? '' : 'Unread. '}\${item.title}: \${item.body}, \${item.time}\`}
      accessibilityState={{ selected: !item.read }}
    >
      <View style={[styles.notifIconWrap, { backgroundColor: item.iconColor + '1A' }]}>
        <Text style={styles.notifIcon}>{item.icon}</Text>
      </View>
      <View style={styles.notifContent}>
        <View style={styles.notifHeader}>
          <Text style={[styles.notifTitle, !item.read && styles.notifTitleUnread]} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.notifTime}>{item.time}</Text>
        </View>
        <Text style={styles.notifBody} numberOfLines={2}>
          {item.body}
        </Text>
      </View>
      {!item.read && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />

      <View style={styles.header}>
        <Text style={styles.screenTitle} accessibilityRole="header">
          Notifications
        </Text>
        {unreadCount > 0 && (
          <TouchableOpacity
            onPress={markAllAsRead}
            accessibilityRole="button"
            accessibilityLabel="Mark all notifications as read"
          >
            <Text style={styles.markAllRead}>Mark all read</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.filterRow}>
        <TouchableOpacity
          style={[styles.filterChip, filter === 'all' && styles.filterChipActive]}
          onPress={() => setFilter('all')}
          accessibilityRole="tab"
          accessibilityState={{ selected: filter === 'all' }}
        >
          <Text style={[styles.filterText, filter === 'all' && styles.filterTextActive]}>
            All
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterChip, filter === 'unread' && styles.filterChipActive]}
          onPress={() => setFilter('unread')}
          accessibilityRole="tab"
          accessibilityState={{ selected: filter === 'unread' }}
        >
          <Text style={[styles.filterText, filter === 'unread' && styles.filterTextActive]}>
            Unread{unreadCount > 0 ? \` (\${unreadCount})\` : ''}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={displayed}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>\\uD83D\\uDD14</Text>
            <Text style={styles.emptyTitle}>All caught up!</Text>
            <Text style={styles.emptySubtitle}>No unread notifications</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '${t.background}',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 16,
    marginBottom: 12,
  },
  screenTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '${t.text}',
  },
  markAllRead: {
    fontSize: 14,
    fontWeight: '600',
    color: '${t.accent}',
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '${t.surface}',
  },
  filterChipActive: {
    backgroundColor: '${t.primary}',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '${t.textSecondary}',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  notifCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '${t.surface}',
    borderRadius: 16,
    padding: 16,
  },
  notifCardUnread: {
    backgroundColor: '${t.primary}0D',
  },
  notifIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifIcon: {
    fontSize: 20,
  },
  notifContent: {
    flex: 1,
    marginLeft: 12,
  },
  notifHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  notifTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '${t.text}',
    flex: 1,
  },
  notifTitleUnread: {
    fontWeight: '700',
  },
  notifTime: {
    fontSize: 12,
    color: '${t.textSecondary}',
    marginLeft: 8,
  },
  notifBody: {
    fontSize: 14,
    color: '${t.textSecondary}',
    lineHeight: 20,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '${t.primary}',
    marginLeft: 8,
    marginTop: 4,
  },
  separator: {
    height: 8,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 80,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '${t.text}',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '${t.textSecondary}',
    marginTop: 4,
  },
});

export default ${name};
`;
  }

  // ── Onboarding Screen ─────────────────────────────────────────────

  private generateOnboardingScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  FlatList,
  Dimensions,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Onboarding walkthrough with illustrations and pagination"}
 * Generated by Mokkoi
 */
interface OnboardingSlide {
  id: string;
  illustration: string;
  title: string;
  subtitle: string;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const SLIDES: OnboardingSlide[] = [
  {
    id: '1',
    illustration: '\\uD83D\\uDE80',
    title: 'Welcome Aboard',
    subtitle: 'Discover a new way to manage your projects and stay organized every day.',
  },
  {
    id: '2',
    illustration: '\\uD83C\\uDFA8',
    title: 'Beautiful Design',
    subtitle: 'Enjoy a clean and modern interface built with care for every detail.',
  },
  {
    id: '3',
    illustration: '\\uD83D\\uDD12',
    title: 'Safe & Secure',
    subtitle: 'Your data is encrypted and protected with industry-leading security.',
  },
  {
    id: '4',
    illustration: '\\u2728',
    title: "Let's Get Started",
    subtitle: 'Create your account and start your journey with us today.',
  },
];

const ${name} = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList<OnboardingSlide>>(null);

  const isLastSlide = currentIndex === SLIDES.length - 1;

  const handleNext = () => {
    if (isLastSlide) {
      // TODO: Navigate to main app
      console.log('Onboarding complete');
      return;
    }
    flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
  };

  const handleSkip = () => {
    // TODO: Navigate to main app
    console.log('Onboarding skipped');
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index ?? 0);
    }
  }).current;

  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const renderSlide = ({ item }: { item: OnboardingSlide }) => (
    <View style={styles.slide} accessibilityRole="summary">
      <View style={styles.illustrationArea}>
        <View style={styles.illustrationCircle}>
          <Text style={styles.illustrationEmoji}>{item.illustration}</Text>
        </View>
      </View>
      <Text style={styles.slideTitle} accessibilityRole="header">
        {item.title}
      </Text>
      <Text style={styles.slideSubtitle}>{item.subtitle}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />

      <View style={styles.topBar}>
        {!isLastSlide ? (
          <TouchableOpacity
            onPress={handleSkip}
            style={styles.skipButton}
            accessibilityRole="button"
            accessibilityLabel="Skip onboarding"
          >
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        ) : (
          <View />
        )}
      </View>

      <FlatList
        ref={flatListRef}
        data={SLIDES}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
      />

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === currentIndex && styles.dotActive]}
              accessibilityRole="tab"
              accessibilityState={{ selected: i === currentIndex }}
              accessibilityLabel={\`Page \${i + 1} of \${SLIDES.length}\`}
            />
          ))}
        </View>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel={isLastSlide ? 'Get started' : 'Next slide'}
        >
          <Text style={styles.nextButtonText}>
            {isLastSlide ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '${t.background}',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  skipButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  skipText: {
    fontSize: 16,
    fontWeight: '500',
    color: '${t.textSecondary}',
  },
  slide: {
    width: ${"`${SCREEN_WIDTH}`"},
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  illustrationArea: {
    marginBottom: 48,
  },
  illustrationCircle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '${t.surface}',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '${t.border}',
  },
  illustrationEmoji: {
    fontSize: 72,
  },
  slideTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '${t.text}',
    textAlign: 'center',
    marginBottom: 12,
  },
  slideSubtitle: {
    fontSize: 16,
    color: '${t.textSecondary}',
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 28,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '${t.border}',
  },
  dotActive: {
    width: 24,
    backgroundColor: '${t.primary}',
  },
  nextButton: {
    backgroundColor: '${t.primary}',
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

export default ${name};
`;
  }

  // ── Empty State Screen ────────────────────────────────────────────

  private generateEmptyStateScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Empty state screen with illustration and call to action"}
 * Generated by Mokkoi
 */
const ${name} = () => {
  const handleAction = () => {
    // TODO: Implement primary action
    console.log('Primary action pressed');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <View style={styles.content}>
        <View style={styles.illustrationWrapper}>
          <View style={styles.illustrationOuter}>
            <View style={styles.illustrationInner}>
              <Text style={styles.illustrationEmoji}>\\uD83D\\uDCED</Text>
            </View>
          </View>
          <View style={styles.decorDot1} />
          <View style={styles.decorDot2} />
          <View style={styles.decorDot3} />
        </View>

        <Text style={styles.title} accessibilityRole="header">
          Nothing Here Yet
        </Text>
        <Text style={styles.subtitle}>
          ${p.description || "It looks like this space is empty. Start by adding your first item to get things going."}
        </Text>

        <TouchableOpacity
          style={styles.ctaButton}
          onPress={handleAction}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Get started"
        >
          <Text style={styles.ctaButtonText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Learn more"
        >
          <Text style={styles.secondaryButtonText}>Learn More</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '${t.background}',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  illustrationWrapper: {
    marginBottom: 40,
    position: 'relative',
  },
  illustrationOuter: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '${t.primary}10',
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationInner: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '${t.surface}',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '${t.border}',
  },
  illustrationEmoji: {
    fontSize: 48,
  },
  decorDot1: {
    position: 'absolute',
    top: 10,
    right: -8,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '${t.accent}',
    opacity: 0.6,
  },
  decorDot2: {
    position: 'absolute',
    bottom: 20,
    left: -12,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '${t.primary}',
    opacity: 0.4,
  },
  decorDot3: {
    position: 'absolute',
    top: 40,
    left: -6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '${t.success}',
    opacity: 0.5,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '${t.text}',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '${t.textSecondary}',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
    maxWidth: 300,
  },
  ctaButton: {
    backgroundColor: '${t.primary}',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 48,
    alignItems: 'center',
    width: '100%',
    maxWidth: 300,
  },
  ctaButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  secondaryButton: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    marginTop: 12,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '${t.accent}',
  },
});

export default ${name};
`;
  }

  // ── Detail Screen ─────────────────────────────────────────────────

  private generateDetailScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  Dimensions,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Detail screen with hero image, content, and action buttons"}
 * Generated by Mokkoi
 */
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HERO_HEIGHT = SCREEN_WIDTH * 0.65;

const ${name} = () => {
  const [bookmarked, setBookmarked] = useState(false);

  const handlePrimaryAction = () => {
    // TODO: Implement primary action
    console.log('Primary action pressed');
  };

  const handleSecondaryAction = () => {
    // TODO: Implement secondary action
    console.log('Secondary action pressed');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroContainer}>
          <View style={styles.heroImage}>
            <Text style={styles.heroEmoji}>\\uD83C\\uDFDE\\uFE0F</Text>
          </View>
          <View style={styles.heroOverlay}>
            <TouchableOpacity
              style={styles.backButton}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Text style={styles.backIcon}>\\u2039</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.bookmarkButton}
              onPress={() => setBookmarked(!bookmarked)}
              accessibilityRole="button"
              accessibilityLabel={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
              accessibilityState={{ selected: bookmarked }}
            >
              <Text style={styles.bookmarkIcon}>
                {bookmarked ? '\\u2605' : '\\u2606'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.contentContainer}>
          <View style={styles.metaRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Featured</Text>
            </View>
            <Text style={styles.metaDate}>March 15, 2025</Text>
          </View>

          <Text style={styles.title} accessibilityRole="header">
            ${p.description || "Exploring Mountain Landscapes"}
          </Text>

          <Text style={styles.description}>
            Discover the breathtaking beauty of untouched wilderness. This comprehensive guide takes you through the most scenic routes, hidden gems, and practical tips for planning your next adventure in the great outdoors.
          </Text>

          <View style={styles.statsRow}>
            {[
              { label: 'Views', value: '2.4K' },
              { label: 'Likes', value: '186' },
              { label: 'Shares', value: '42' },
            ].map((stat, i) => (
              <View key={i} style={styles.statItem}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>

          <View style={styles.detailSection}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.sectionText}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.actionBar}>
        <TouchableOpacity
          style={styles.secondaryAction}
          onPress={handleSecondaryAction}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Share"
        >
          <Text style={styles.secondaryActionText}>Share</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.primaryAction}
          onPress={handlePrimaryAction}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Continue"
        >
          <Text style={styles.primaryActionText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '${t.background}',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  heroContainer: {
    position: 'relative',
  },
  heroImage: {
    width: SCREEN_WIDTH,
    height: HERO_HEIGHT,
    backgroundColor: '${t.surface}',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: {
    fontSize: 72,
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '${t.background}CC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 28,
    color: '${t.text}',
    fontWeight: '300',
    lineHeight: 28,
  },
  bookmarkButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '${t.background}CC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookmarkIcon: {
    fontSize: 22,
    color: '${t.accent}',
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  badge: {
    backgroundColor: '${t.primary}1A',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '${t.primary}',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  metaDate: {
    fontSize: 13,
    color: '${t.textSecondary}',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '${t.text}',
    lineHeight: 34,
    marginBottom: 16,
  },
  description: {
    fontSize: 15,
    color: '${t.textSecondary}',
    lineHeight: 24,
    marginBottom: 24,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '${t.surface}',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '${t.text}',
  },
  statLabel: {
    fontSize: 12,
    color: '${t.textSecondary}',
    marginTop: 4,
  },
  detailSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '${t.text}',
    marginBottom: 10,
  },
  sectionText: {
    fontSize: 15,
    color: '${t.textSecondary}',
    lineHeight: 24,
  },
  actionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '${t.background}',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '${t.border}',
  },
  secondaryAction: {
    flex: 1,
    borderWidth: 1,
    borderColor: '${t.border}',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  secondaryActionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '${t.text}',
  },
  primaryAction: {
    flex: 2,
    backgroundColor: '${t.primary}',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryActionText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

export default ${name};
`;
  }

  // ── Error Screen ───────────────────────────────────────────────────

  private generateErrorScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Error screen with illustration, message, and retry button"}
 * Generated by Mokkoi
 */
const ${name} = () => {
  const handleRetry = () => {
    // TODO: Implement retry logic
    console.log('Retry pressed');
  };

  const handleGoBack = () => {
    // TODO: Implement navigation back
    console.log('Go back pressed');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <View style={styles.content}>
        <View style={styles.illustrationWrapper}>
          <View style={styles.illustrationCircle}>
            <Text style={styles.illustrationEmoji}>\\u26A0\\uFE0F</Text>
          </View>
          <View style={styles.xMark1} />
          <View style={styles.xMark2} />
        </View>

        <Text style={styles.errorCode} accessibilityRole="header">Something Went Wrong</Text>
        <Text style={styles.errorMessage}>
          We couldn't complete your request. Please check your connection and try again.
        </Text>

        <TouchableOpacity
          style={styles.retryBtn}
          onPress={handleRetry}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Try again"
        >
          <Text style={styles.retryBtnText}>Try Again</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={handleGoBack}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text style={styles.backBtnText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  illustrationWrapper: { marginBottom: 32, position: 'relative' },
  illustrationCircle: {
    width: 140, height: 140, borderRadius: 70, backgroundColor: '${t.error}10',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '${t.error}30',
  },
  illustrationEmoji: { fontSize: 56 },
  xMark1: {
    position: 'absolute', top: 8, right: -4, width: 12, height: 12, borderRadius: 6,
    backgroundColor: '${t.error}', opacity: 0.3,
  },
  xMark2: {
    position: 'absolute', bottom: 12, left: -8, width: 8, height: 8, borderRadius: 4,
    backgroundColor: '${t.error}', opacity: 0.2,
  },
  errorCode: { fontSize: 22, fontWeight: '700', color: '${t.text}', textAlign: 'center', marginBottom: 12 },
  errorMessage: {
    fontSize: 16, color: '${t.textSecondary}', textAlign: 'center', lineHeight: 24,
    marginBottom: 32, maxWidth: 300,
  },
  retryBtn: {
    backgroundColor: '${t.primary}', borderRadius: 14, paddingVertical: 16,
    paddingHorizontal: 48, alignItems: 'center', width: '100%', maxWidth: 300,
  },
  retryBtnText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  backBtn: { paddingVertical: 14, paddingHorizontal: 24, marginTop: 12 },
  backBtnText: { fontSize: 15, fontWeight: '600', color: '${t.accent}' },
});

export default ${name};
`;
  }

  // ── Success Screen ────────────────────────────────────────────────

  private generateSuccessScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Success screen with checkmark, message, and continue button"}
 * Generated by Mokkoi
 */
const ${name} = () => {
  const handleContinue = () => {
    // TODO: Navigate to next screen
    console.log('Continue pressed');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <View style={styles.content}>
        <View style={styles.checkArea}>
          <View style={styles.outerRing}>
            <View style={styles.innerRing}>
              <Text style={styles.checkmark}>\\u2713</Text>
            </View>
          </View>
          <View style={styles.sparkle1} />
          <View style={styles.sparkle2} />
          <View style={styles.sparkle3} />
        </View>

        <Text style={styles.title} accessibilityRole="header">Success!</Text>
        <Text style={styles.message}>
          ${p.description || "Your action has been completed successfully. Everything is set up and ready to go."}
        </Text>

        <TouchableOpacity
          style={styles.continueBtn}
          onPress={handleContinue}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Continue"
        >
          <Text style={styles.continueBtnText}>Continue</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          accessibilityRole="button"
          accessibilityLabel="View details"
        >
          <Text style={styles.secondaryBtnText}>View Details</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  checkArea: { marginBottom: 40, position: 'relative' },
  outerRing: {
    width: 140, height: 140, borderRadius: 70, backgroundColor: '${t.success}10',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 3, borderColor: '${t.success}30',
  },
  innerRing: {
    width: 100, height: 100, borderRadius: 50, backgroundColor: '${t.success}',
    alignItems: 'center', justifyContent: 'center',
  },
  checkmark: { fontSize: 48, color: '#FFFFFF', fontWeight: '700' },
  sparkle1: {
    position: 'absolute', top: -4, right: 8, width: 12, height: 12, borderRadius: 6,
    backgroundColor: '${t.success}', opacity: 0.5,
  },
  sparkle2: {
    position: 'absolute', top: 20, left: -12, width: 8, height: 8, borderRadius: 4,
    backgroundColor: '${t.accent}', opacity: 0.6,
  },
  sparkle3: {
    position: 'absolute', bottom: 8, right: -8, width: 10, height: 10, borderRadius: 5,
    backgroundColor: '${t.primary}', opacity: 0.4,
  },
  title: { fontSize: 28, fontWeight: '700', color: '${t.text}', marginBottom: 12 },
  message: {
    fontSize: 16, color: '${t.textSecondary}', textAlign: 'center', lineHeight: 24,
    marginBottom: 40, maxWidth: 300,
  },
  continueBtn: {
    backgroundColor: '${t.primary}', borderRadius: 14, paddingVertical: 16,
    paddingHorizontal: 48, alignItems: 'center', width: '100%', maxWidth: 300,
  },
  continueBtnText: { fontSize: 17, fontWeight: '700', color: '#FFFFFF' },
  secondaryBtn: { paddingVertical: 16, paddingHorizontal: 24, marginTop: 8 },
  secondaryBtnText: { fontSize: 15, fontWeight: '600', color: '${t.accent}' },
});

export default ${name};
`;
  }

  // ── Splash / Loading Screen ───────────────────────────────────────

  private generateSplashScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Splash / loading screen with logo and brand colors"}
 * Generated by Mokkoi
 */
const ${name} = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <View style={styles.content}>
        <View style={styles.logoWrapper}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>M</Text>
          </View>
          <View style={styles.logoGlow} />
        </View>

        <Text style={styles.appName} accessibilityRole="header">${p.name || "Mokkoi"}</Text>
        <Text style={styles.tagline}>${p.description || "Design at the speed of thought"}</Text>

        <View style={styles.loaderArea}>
          <ActivityIndicator
            size="large"
            color="${t.primary}"
            accessibilityLabel="Loading"
          />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </View>

      <Text style={styles.footer}>v1.0.0</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  logoWrapper: { marginBottom: 24, position: 'relative', alignItems: 'center', justifyContent: 'center' },
  logoCircle: {
    width: 100, height: 100, borderRadius: 28, backgroundColor: '${t.primary}',
    alignItems: 'center', justifyContent: 'center',
  },
  logoText: { fontSize: 48, fontWeight: '800', color: '#FFFFFF' },
  logoGlow: {
    position: 'absolute', width: 140, height: 140, borderRadius: 70,
    backgroundColor: '${t.primary}', opacity: 0.08,
  },
  appName: { fontSize: 32, fontWeight: '800', color: '${t.text}', marginBottom: 8 },
  tagline: { fontSize: 16, color: '${t.textSecondary}', marginBottom: 48 },
  loaderArea: { alignItems: 'center', gap: 16 },
  loadingText: { fontSize: 14, color: '${t.textSecondary}' },
  footer: {
    fontSize: 13, color: '${t.textSecondary}', textAlign: 'center', paddingBottom: 32, opacity: 0.5,
  },
});

export default ${name};
`;
  }

  // ── Tab Navigator Shell ────────────────────────────────────────────

  private generateTabNavigatorScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Bottom tab navigator shell with active/inactive states"}
 * Generated by Mokkoi
 */
interface Tab {
  key: string;
  label: string;
  icon: string;
  activeIcon: string;
}

const TABS: Tab[] = [
  { key: 'home', label: 'Home', icon: '\\u2302', activeIcon: '\\u2302' },
  { key: 'search', label: 'Search', icon: '\\uD83D\\uDD0D', activeIcon: '\\uD83D\\uDD0E' },
  { key: 'add', label: 'Create', icon: '\\uFF0B', activeIcon: '\\uFF0B' },
  { key: 'inbox', label: 'Inbox', icon: '\\u2709', activeIcon: '\\u2709\\uFE0F' },
  { key: 'profile', label: 'Profile', icon: '\\uD83D\\uDC64', activeIcon: '\\uD83D\\uDC64' },
];

const ${name} = () => {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />

      <View style={styles.content}>
        <Text style={styles.contentTitle} accessibilityRole="header">
          {TABS.find((t) => t.key === activeTab)?.label}
        </Text>
        <Text style={styles.contentSubtitle}>
          Tab content for "{activeTab}" would render here.
        </Text>
      </View>

      <View style={styles.tabBar} accessibilityRole="tablist">
        {TABS.map((tab) => {
          const active = activeTab === tab.key;
          const isCreate = tab.key === 'add';
          return (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tabItem, isCreate && styles.createTab]}
              onPress={() => setActiveTab(tab.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={tab.label}
            >
              {isCreate ? (
                <View style={styles.createButton}>
                  <Text style={styles.createIcon}>{tab.icon}</Text>
                </View>
              ) : (
                <>
                  <Text style={[styles.tabIcon, active && styles.tabIconActive]}>
                    {active ? tab.activeIcon : tab.icon}
                  </Text>
                  <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
                    {tab.label}
                  </Text>
                  {active && <View style={styles.activeIndicator} />}
                </>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  contentTitle: { fontSize: 24, fontWeight: '700', color: '${t.text}', marginBottom: 8 },
  contentSubtitle: { fontSize: 15, color: '${t.textSecondary}', textAlign: 'center' },
  tabBar: {
    flexDirection: 'row', backgroundColor: '${t.surface}',
    borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '${t.border}',
    paddingBottom: 20, paddingTop: 8,
  },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 4 },
  createTab: { marginTop: -16 },
  tabIcon: { fontSize: 22, color: '${t.textSecondary}', marginBottom: 4 },
  tabIconActive: { color: '${t.primary}' },
  tabLabel: { fontSize: 11, fontWeight: '500', color: '${t.textSecondary}' },
  tabLabelActive: { color: '${t.primary}', fontWeight: '700' },
  activeIndicator: {
    width: 4, height: 4, borderRadius: 2, backgroundColor: '${t.primary}', marginTop: 4,
  },
  createButton: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: '${t.primary}',
    alignItems: 'center', justifyContent: 'center',
  },
  createIcon: { fontSize: 24, color: '#FFFFFF', fontWeight: '300' },
});

export default ${name};
`;
  }

  // ── Modal / Bottom Sheet Screen ───────────────────────────────────

  private generateBottomSheetScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  StatusBar,
  Dimensions,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Modal bottom sheet with drag handle and actions"}
 * Generated by Mokkoi
 */
const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const OPTIONS = [
  { id: '1', icon: '\\uD83D\\uDCF7', label: 'Take Photo' },
  { id: '2', icon: '\\uD83D\\uDDBC\\uFE0F', label: 'Choose from Library' },
  { id: '3', icon: '\\uD83D\\uDCC1', label: 'Browse Files' },
  { id: '4', icon: '\\uD83D\\uDD17', label: 'Paste Link' },
];

const ${name} = () => {
  const [visible, setVisible] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />

      <View style={styles.pageContent}>
        <TouchableOpacity
          style={styles.triggerBtn}
          onPress={() => setVisible(true)}
          accessibilityRole="button"
          accessibilityLabel="Open bottom sheet"
        >
          <Text style={styles.triggerBtnText}>Show Bottom Sheet</Text>
        </TouchableOpacity>
      </View>

      {visible && (
        <View style={styles.overlay}>
          <TouchableOpacity
            style={styles.backdrop}
            activeOpacity={1}
            onPress={() => setVisible(false)}
            accessibilityRole="button"
            accessibilityLabel="Close bottom sheet"
          />
          <View style={styles.sheet} accessibilityRole="dialog">
            <View style={styles.dragHandle} />
            <Text style={styles.sheetTitle}>Add Attachment</Text>
            <Text style={styles.sheetSubtitle}>Choose how you want to add a file</Text>

            <View style={styles.optionsList}>
              {OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt.id}
                  style={styles.optionRow}
                  activeOpacity={0.7}
                  accessibilityRole="button"
                  accessibilityLabel={opt.label}
                >
                  <View style={styles.optionIcon}>
                    <Text style={styles.optionEmoji}>{opt.icon}</Text>
                  </View>
                  <Text style={styles.optionLabel}>{opt.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setVisible(false)}
              accessibilityRole="button"
              accessibilityLabel="Cancel"
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  pageContent: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  triggerBtn: {
    backgroundColor: '${t.primary}', borderRadius: 12, paddingVertical: 16, paddingHorizontal: 32,
  },
  triggerBtnText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'flex-end' },
  backdrop: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)',
  },
  sheet: {
    backgroundColor: '${t.surface}', borderTopLeftRadius: 24, borderTopRightRadius: 24,
    paddingHorizontal: 20, paddingBottom: 40, maxHeight: SCREEN_HEIGHT * 0.7,
  },
  dragHandle: {
    width: 36, height: 4, borderRadius: 2, backgroundColor: '${t.border}',
    alignSelf: 'center', marginTop: 12, marginBottom: 20,
  },
  sheetTitle: { fontSize: 20, fontWeight: '700', color: '${t.text}', marginBottom: 4 },
  sheetSubtitle: { fontSize: 14, color: '${t.textSecondary}', marginBottom: 20 },
  optionsList: { gap: 4 },
  optionRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 14, gap: 16,
    borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '${t.border}',
  },
  optionIcon: {
    width: 44, height: 44, borderRadius: 12, backgroundColor: '${t.background}',
    alignItems: 'center', justifyContent: 'center',
  },
  optionEmoji: { fontSize: 20 },
  optionLabel: { fontSize: 16, fontWeight: '500', color: '${t.text}' },
  cancelBtn: {
    marginTop: 16, paddingVertical: 16, borderRadius: 14,
    backgroundColor: '${t.background}', alignItems: 'center',
  },
  cancelBtnText: { fontSize: 16, fontWeight: '600', color: '${t.textSecondary}' },
});

export default ${name};
`;
  }

  // ── Form Screen ───────────────────────────────────────────────────

  private generateFormScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  Switch,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Form with various input types: text, email, phone, dropdown, date, toggle"}
 * Generated by Mokkoi
 */
const CATEGORY_OPTIONS = ['Personal', 'Business', 'Education', 'Other'];

const ${name} = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [date, setDate] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [notes, setNotes] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <Text style={styles.screenTitle} accessibilityRole="header">New Entry</Text>
          <Text style={styles.subtitle}>${p.description || "Fill in the details below"}</Text>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="John Doe"
              placeholderTextColor="${t.textSecondary}"
              value={fullName}
              onChangeText={setFullName}
              autoCapitalize="words"
              autoComplete="name"
              accessibilityLabel="Full name"
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor="${t.textSecondary}"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              accessibilityLabel="Email address"
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              placeholder="+1 (555) 000-0000"
              placeholderTextColor="${t.textSecondary}"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              autoComplete="tel"
              accessibilityLabel="Phone number"
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Category</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setShowDropdown(!showDropdown)}
              accessibilityRole="combobox"
              accessibilityLabel={\`Category: \${category || 'Select'}\`}
            >
              <Text style={[styles.dropdownText, !category && styles.placeholderText]}>
                {category || 'Select a category'}
              </Text>
              <Text style={styles.dropdownArrow}>{showDropdown ? '\\u25B2' : '\\u25BC'}</Text>
            </TouchableOpacity>
            {showDropdown && (
              <View style={styles.dropdownMenu}>
                {CATEGORY_OPTIONS.map((opt) => (
                  <TouchableOpacity
                    key={opt}
                    style={styles.dropdownOption}
                    onPress={() => { setCategory(opt); setShowDropdown(false); }}
                    accessibilityRole="option"
                  >
                    <Text style={[styles.dropdownOptionText, category === opt && styles.dropdownOptionSelected]}>
                      {opt}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Date</Text>
            <TextInput
              style={styles.input}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="${t.textSecondary}"
              value={date}
              onChangeText={setDate}
              accessibilityLabel="Date"
              accessibilityHint="Enter date in year month day format"
            />
          </View>

          <View style={styles.toggleRow}>
            <View style={styles.toggleInfo}>
              <Text style={styles.label}>Enable Notifications</Text>
              <Text style={styles.toggleHint}>Receive updates about this entry</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '${t.border}', true: '${t.primary}' }}
              thumbColor="#FFFFFF"
              accessibilityRole="switch"
              accessibilityLabel="Enable notifications"
              accessibilityState={{ checked: notifications }}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Notes</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Additional notes..."
              placeholderTextColor="${t.textSecondary}"
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              accessibilityLabel="Notes"
            />
          </View>

          <TouchableOpacity
            style={styles.submitBtn}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Submit form"
          >
            <Text style={styles.submitBtnText}>Submit</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  keyboardView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  screenTitle: { fontSize: 28, fontWeight: '700', color: '${t.text}', marginTop: 16 },
  subtitle: { fontSize: 15, color: '${t.textSecondary}', marginTop: 4, marginBottom: 24 },
  fieldGroup: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '${t.text}', marginBottom: 8 },
  input: {
    backgroundColor: '${t.surface}', borderWidth: 1, borderColor: '${t.border}',
    borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '${t.text}',
  },
  textArea: { minHeight: 100, paddingTop: 14 },
  dropdown: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '${t.surface}', borderWidth: 1, borderColor: '${t.border}',
    borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14,
  },
  dropdownText: { fontSize: 16, color: '${t.text}' },
  placeholderText: { color: '${t.textSecondary}' },
  dropdownArrow: { fontSize: 12, color: '${t.textSecondary}' },
  dropdownMenu: {
    backgroundColor: '${t.surface}', borderWidth: 1, borderColor: '${t.border}',
    borderRadius: 12, marginTop: 4, overflow: 'hidden',
  },
  dropdownOption: { paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '${t.border}' },
  dropdownOptionText: { fontSize: 16, color: '${t.text}' },
  dropdownOptionSelected: { color: '${t.primary}', fontWeight: '600' },
  toggleRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '${t.surface}', borderRadius: 12, padding: 16, marginBottom: 20,
  },
  toggleInfo: { flex: 1, marginRight: 12 },
  toggleHint: { fontSize: 13, color: '${t.textSecondary}', marginTop: 4 },
  submitBtn: {
    backgroundColor: '${t.primary}', borderRadius: 14, paddingVertical: 18,
    alignItems: 'center', marginTop: 8,
  },
  submitBtnText: { fontSize: 17, fontWeight: '700', color: '#FFFFFF' },
});

export default ${name};
`;
  }

  // ── Product Listing Screen ─────────────────────────────────────────

  private generateProductListingScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  FlatList,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Product listing grid with filters, sort, and price tags"}
 * Generated by Mokkoi
 */
interface Product {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  image: string;
  rating: number;
  reviews: number;
  tag?: string;
}

const PRODUCTS: Product[] = [
  { id: '1', name: 'Wireless Headphones', price: '\\$79.99', originalPrice: '\\$99.99', image: '\\uD83C\\uDFA7', rating: 4.5, reviews: 234, tag: 'Sale' },
  { id: '2', name: 'Smart Watch', price: '\\$199.99', image: '\\u231A', rating: 4.8, reviews: 512 },
  { id: '3', name: 'Laptop Stand', price: '\\$49.99', image: '\\uD83D\\uDCBB', rating: 4.2, reviews: 89 },
  { id: '4', name: 'Desk Lamp', price: '\\$34.99', image: '\\uD83D\\uDCA1', rating: 4.6, reviews: 156, tag: 'New' },
  { id: '5', name: 'Mechanical Keyboard', price: '\\$129.99', image: '\\u2328\\uFE0F', rating: 4.7, reviews: 341 },
  { id: '6', name: 'USB-C Hub', price: '\\$59.99', originalPrice: '\\$79.99', image: '\\uD83D\\uDD0C', rating: 4.3, reviews: 178, tag: 'Sale' },
];

const SORT_OPTIONS = ['Popular', 'Newest', 'Price: Low', 'Price: High'];

const ${name} = () => {
  const [sort, setSort] = useState('Popular');

  const renderProduct = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={styles.productCard}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={\`\${item.name}, \${item.price}, \${item.rating} stars\`}
    >
      {item.tag && (
        <View style={[styles.productTag, item.tag === 'Sale' ? styles.saleTag : styles.newTag]}>
          <Text style={styles.productTagText}>{item.tag}</Text>
        </View>
      )}
      <View style={styles.productImage}>
        <Text style={styles.productEmoji}>{item.image}</Text>
      </View>
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
        <View style={styles.ratingRow}>
          <Text style={styles.ratingStar}>\\u2605</Text>
          <Text style={styles.ratingText}>{item.rating}</Text>
          <Text style={styles.reviewCount}>({item.reviews})</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{item.price}</Text>
          {item.originalPrice && <Text style={styles.originalPrice}>{item.originalPrice}</Text>}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <View style={styles.header}>
        <Text style={styles.screenTitle} accessibilityRole="header">Shop</Text>
        <Text style={styles.resultCount}>{PRODUCTS.length} products</Text>
      </View>

      <View style={styles.sortRow}>
        {SORT_OPTIONS.map((s) => (
          <TouchableOpacity
            key={s}
            style={[styles.sortChip, sort === s && styles.sortChipActive]}
            onPress={() => setSort(s)}
            accessibilityRole="tab"
            accessibilityState={{ selected: sort === s }}
          >
            <Text style={[styles.sortText, sort === s && styles.sortTextActive]}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={PRODUCTS}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  screenTitle: { fontSize: 28, fontWeight: '700', color: '${t.text}' },
  resultCount: { fontSize: 14, color: '${t.textSecondary}', marginTop: 4 },
  sortRow: { flexDirection: 'row', paddingHorizontal: 20, marginBottom: 16, gap: 8 },
  sortChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '${t.surface}' },
  sortChipActive: { backgroundColor: '${t.primary}' },
  sortText: { fontSize: 13, fontWeight: '600', color: '${t.textSecondary}' },
  sortTextActive: { color: '#FFFFFF' },
  listContent: { paddingHorizontal: 20, paddingBottom: 40, gap: 12 },
  row: { gap: 12 },
  productCard: { flex: 1, backgroundColor: '${t.surface}', borderRadius: 16, overflow: 'hidden' },
  productTag: { position: 'absolute', top: 8, left: 8, zIndex: 1, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  saleTag: { backgroundColor: '${t.error}' },
  newTag: { backgroundColor: '${t.accent}' },
  productTagText: { fontSize: 11, fontWeight: '700', color: '#FFFFFF', textTransform: 'uppercase' },
  productImage: {
    height: 120, backgroundColor: '${t.background}', alignItems: 'center', justifyContent: 'center',
  },
  productEmoji: { fontSize: 44 },
  productInfo: { padding: 12 },
  productName: { fontSize: 14, fontWeight: '600', color: '${t.text}', marginBottom: 6 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 6 },
  ratingStar: { fontSize: 13, color: '#FBBF24' },
  ratingText: { fontSize: 13, fontWeight: '600', color: '${t.text}' },
  reviewCount: { fontSize: 12, color: '${t.textSecondary}' },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  price: { fontSize: 16, fontWeight: '700', color: '${t.text}' },
  originalPrice: { fontSize: 13, color: '${t.textSecondary}', textDecorationLine: 'line-through' },
});

export default ${name};
`;
  }

  // ── Product Detail Screen (E-commerce) ────────────────────────────

  private generateProductDetailScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  StatusBar,
  Dimensions,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Product detail with image carousel, pricing, and reviews"}
 * Generated by Mokkoi
 */
const { width: SCREEN_WIDTH } = Dimensions.get('window');

const IMAGES = ['\\uD83C\\uDFA7', '\\uD83D\\uDCE6', '\\uD83C\\uDFB5'];

interface Review {
  id: string;
  user: string;
  rating: number;
  text: string;
  date: string;
}

const REVIEWS: Review[] = [
  { id: '1', user: 'Alex M.', rating: 5, text: 'Amazing sound quality! Worth every penny.', date: '2 days ago' },
  { id: '2', user: 'Jordan K.', rating: 4, text: 'Great build quality, comfortable for long sessions.', date: '1 week ago' },
];

const ${name} = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.carousel}>
          <View style={styles.carouselImage}>
            <Text style={styles.carouselEmoji}>{IMAGES[selectedImage]}</Text>
          </View>
          <View style={styles.carouselDots}>
            {IMAGES.map((_, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => setSelectedImage(i)}
                accessibilityRole="tab"
                accessibilityState={{ selected: i === selectedImage }}
                accessibilityLabel={\`Image \${i + 1} of \${IMAGES.length}\`}
              >
                <View style={[styles.dot, i === selectedImage && styles.dotActive]} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.details}>
          <View style={styles.titleRow}>
            <Text style={styles.productName} accessibilityRole="header">Wireless Headphones Pro</Text>
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingStar}>\\u2605</Text>
              <Text style={styles.ratingNum}>4.8</Text>
            </View>
          </View>
          <Text style={styles.reviewCount}>Based on 234 reviews</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>\\$79.99</Text>
            <Text style={styles.originalPrice}>\\$99.99</Text>
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>-20%</Text>
            </View>
          </View>

          <Text style={styles.description}>
            Premium wireless headphones with active noise cancellation, 30-hour battery life, and ultra-comfortable ear cushions. Perfect for music, calls, and focus.
          </Text>

          <View style={styles.quantityRow}>
            <Text style={styles.quantityLabel}>Quantity</Text>
            <View style={styles.quantityControl}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
                accessibilityRole="button"
                accessibilityLabel="Decrease quantity"
              >
                <Text style={styles.qtyBtnText}>\\u2212</Text>
              </TouchableOpacity>
              <Text style={styles.qtyValue}>{quantity}</Text>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => setQuantity(quantity + 1)}
                accessibilityRole="button"
                accessibilityLabel="Increase quantity"
              >
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.reviewsSection}>
            <Text style={styles.sectionTitle}>Reviews</Text>
            {REVIEWS.map((r) => (
              <View key={r.id} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewUser}>{r.user}</Text>
                  <Text style={styles.reviewStars}>{'\\u2605'.repeat(r.rating)}{'\\u2606'.repeat(5 - r.rating)}</Text>
                </View>
                <Text style={styles.reviewText}>{r.text}</Text>
                <Text style={styles.reviewDate}>{r.date}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={styles.bottomPrice}>
          <Text style={styles.bottomPriceLabel}>Total</Text>
          <Text style={styles.bottomPriceValue}>\\$\{(79.99 * quantity).toFixed(2)}</Text>
        </View>
        <TouchableOpacity
          style={styles.addToCartBtn}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Add to cart"
        >
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollContent: { paddingBottom: 100 },
  carousel: { alignItems: 'center' },
  carouselImage: {
    width: SCREEN_WIDTH, height: SCREEN_WIDTH * 0.7, backgroundColor: '${t.surface}',
    alignItems: 'center', justifyContent: 'center',
  },
  carouselEmoji: { fontSize: 80 },
  carouselDots: { flexDirection: 'row', gap: 8, marginTop: 12 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '${t.border}' },
  dotActive: { width: 24, backgroundColor: '${t.primary}' },
  details: { paddingHorizontal: 20, paddingTop: 20 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  productName: { fontSize: 24, fontWeight: '700', color: '${t.text}', flex: 1, marginRight: 12 },
  ratingBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '${t.surface}', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4, gap: 4 },
  ratingStar: { fontSize: 14, color: '#FBBF24' },
  ratingNum: { fontSize: 14, fontWeight: '700', color: '${t.text}' },
  reviewCount: { fontSize: 13, color: '${t.textSecondary}', marginTop: 4, marginBottom: 16 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  price: { fontSize: 28, fontWeight: '800', color: '${t.text}' },
  originalPrice: { fontSize: 18, color: '${t.textSecondary}', textDecorationLine: 'line-through' },
  discountBadge: { backgroundColor: '${t.error}1A', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  discountText: { fontSize: 13, fontWeight: '700', color: '${t.error}' },
  description: { fontSize: 15, color: '${t.textSecondary}', lineHeight: 24, marginBottom: 20 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 },
  quantityLabel: { fontSize: 16, fontWeight: '600', color: '${t.text}' },
  quantityControl: { flexDirection: 'row', alignItems: 'center', backgroundColor: '${t.surface}', borderRadius: 12, overflow: 'hidden' },
  qtyBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  qtyBtnText: { fontSize: 20, color: '${t.text}', fontWeight: '500' },
  qtyValue: { fontSize: 16, fontWeight: '700', color: '${t.text}', paddingHorizontal: 16 },
  reviewsSection: { marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '${t.text}', marginBottom: 12 },
  reviewCard: { backgroundColor: '${t.surface}', borderRadius: 14, padding: 16, marginBottom: 8 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  reviewUser: { fontSize: 14, fontWeight: '700', color: '${t.text}' },
  reviewStars: { fontSize: 14, color: '#FBBF24' },
  reviewText: { fontSize: 14, color: '${t.textSecondary}', lineHeight: 20 },
  reviewDate: { fontSize: 12, color: '${t.textSecondary}', marginTop: 8 },
  bottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 32, backgroundColor: '${t.background}',
    borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '${t.border}', gap: 16,
  },
  bottomPrice: { flex: 1 },
  bottomPriceLabel: { fontSize: 13, color: '${t.textSecondary}' },
  bottomPriceValue: { fontSize: 22, fontWeight: '800', color: '${t.text}' },
  addToCartBtn: { flex: 2, backgroundColor: '${t.primary}', borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  addToCartText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});

export default ${name};
`;
  }

  // ── Cart / Checkout Screen ────────────────────────────────────────

  private generateCartScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  FlatList,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Shopping cart with quantity controls and checkout"}
 * Generated by Mokkoi
 */
interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

const INITIAL_CART: CartItem[] = [
  { id: '1', name: 'Wireless Headphones', price: 79.99, image: '\\uD83C\\uDFA7', quantity: 1 },
  { id: '2', name: 'Smart Watch', price: 199.99, image: '\\u231A', quantity: 1 },
  { id: '3', name: 'USB-C Hub', price: 59.99, image: '\\uD83D\\uDD0C', quantity: 2 },
];

const ${name} = () => {
  const [items, setItems] = useState<CartItem[]>(INITIAL_CART);

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i))
        .filter((i) => i.quantity > 0),
    );
  };

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal + shipping;

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.cartItem} accessibilityLabel={\`\${item.name}, \\$\${item.price}, quantity \${item.quantity}\`}>
      <View style={styles.itemImage}>
        <Text style={styles.itemEmoji}>{item.image}</Text>
      </View>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.itemPrice}>\\$\{item.price.toFixed(2)}</Text>
      </View>
      <View style={styles.qtyControl}>
        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => updateQty(item.id, -1)}
          accessibilityRole="button"
          accessibilityLabel="Decrease quantity"
        >
          <Text style={styles.qtyBtnText}>\\u2212</Text>
        </TouchableOpacity>
        <Text style={styles.qtyValue}>{item.quantity}</Text>
        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => updateQty(item.id, 1)}
          accessibilityRole="button"
          accessibilityLabel="Increase quantity"
        >
          <Text style={styles.qtyBtnText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <View style={styles.header}>
        <Text style={styles.screenTitle} accessibilityRole="header">Cart</Text>
        <Text style={styles.itemCount}>{items.length} items</Text>
      </View>

      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>\\uD83D\\uDED2</Text>
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
          </View>
        }
      />

      {items.length > 0 && (
        <View style={styles.summary}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>\\$\{subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Shipping</Text>
            <Text style={[styles.summaryValue, shipping === 0 && styles.freeShipping]}>
              {shipping === 0 ? 'Free' : \`\\$\${shipping.toFixed(2)}\`}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>\\$\{total.toFixed(2)}</Text>
          </View>
          <TouchableOpacity
            style={styles.checkoutBtn}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel={\`Checkout, total \\$\${total.toFixed(2)}\`}
          >
            <Text style={styles.checkoutBtnText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline',
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12,
  },
  screenTitle: { fontSize: 28, fontWeight: '700', color: '${t.text}' },
  itemCount: { fontSize: 15, color: '${t.textSecondary}' },
  listContent: { paddingHorizontal: 20, paddingBottom: 16 },
  cartItem: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '${t.surface}',
    borderRadius: 16, padding: 12, marginBottom: 8,
  },
  itemImage: {
    width: 56, height: 56, borderRadius: 12, backgroundColor: '${t.background}',
    alignItems: 'center', justifyContent: 'center',
  },
  itemEmoji: { fontSize: 28 },
  itemInfo: { flex: 1, marginLeft: 12 },
  itemName: { fontSize: 15, fontWeight: '600', color: '${t.text}' },
  itemPrice: { fontSize: 15, fontWeight: '700', color: '${t.text}', marginTop: 4 },
  qtyControl: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '${t.background}',
    borderRadius: 10, overflow: 'hidden',
  },
  qtyBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  qtyBtnText: { fontSize: 18, color: '${t.text}', fontWeight: '500' },
  qtyValue: { fontSize: 15, fontWeight: '700', color: '${t.text}', paddingHorizontal: 8 },
  emptyState: { alignItems: 'center', paddingTop: 80 },
  emptyEmoji: { fontSize: 48, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: '${t.text}' },
  summary: {
    backgroundColor: '${t.surface}', borderTopLeftRadius: 24, borderTopRightRadius: 24,
    paddingHorizontal: 24, paddingTop: 24, paddingBottom: 32,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  summaryLabel: { fontSize: 15, color: '${t.textSecondary}' },
  summaryValue: { fontSize: 15, fontWeight: '600', color: '${t.text}' },
  freeShipping: { color: '${t.success}' },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: '${t.border}', marginVertical: 12 },
  totalLabel: { fontSize: 18, fontWeight: '700', color: '${t.text}' },
  totalValue: { fontSize: 22, fontWeight: '800', color: '${t.text}' },
  checkoutBtn: {
    backgroundColor: '${t.primary}', borderRadius: 14, paddingVertical: 18,
    alignItems: 'center', marginTop: 16,
  },
  checkoutBtnText: { fontSize: 17, fontWeight: '700', color: '#FFFFFF' },
});

export default ${name};
`;
  }

  // ── User Feed Screen ───────────────────────────────────────────────

  private generateUserFeedScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  FlatList,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Social feed with post cards, likes, and comments"}
 * Generated by Mokkoi
 */
interface Post {
  id: string;
  user: { name: string; initials: string; color: string };
  timeAgo: string;
  text: string;
  image: string;
  likes: number;
  comments: number;
  liked: boolean;
}

const FEED: Post[] = [
  {
    id: '1',
    user: { name: 'Sarah Chen', initials: 'SC', color: '${t.accent}' },
    timeAgo: '2h ago',
    text: 'Just finished an amazing hike! The views from the summit were absolutely breathtaking.',
    image: '\\uD83C\\uDF04',
    likes: 42,
    comments: 8,
    liked: false,
  },
  {
    id: '2',
    user: { name: 'Alex Morgan', initials: 'AM', color: '${t.primary}' },
    timeAgo: '4h ago',
    text: 'New project launch day! So excited to share what the team has been building.',
    image: '\\uD83D\\uDE80',
    likes: 128,
    comments: 23,
    liked: true,
  },
  {
    id: '3',
    user: { name: 'Jordan Lee', initials: 'JL', color: '${t.error}' },
    timeAgo: '6h ago',
    text: 'Sunday brunch never disappoints. Anyone else a fan of avocado toast?',
    image: '\\uD83E\\uDD51',
    likes: 67,
    comments: 12,
    liked: false,
  },
];

const ${name} = () => {
  const [posts, setPosts] = useState<Post[]>(FEED);

  const toggleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p,
      ),
    );
  };

  const renderPost = ({ item }: { item: Post }) => (
    <View style={styles.postCard} accessibilityRole="article">
      <View style={styles.postHeader}>
        <View style={[styles.postAvatar, { backgroundColor: item.user.color }]}>
          <Text style={styles.postAvatarText}>{item.user.initials}</Text>
        </View>
        <View style={styles.postUserInfo}>
          <Text style={styles.postUserName}>{item.user.name}</Text>
          <Text style={styles.postTime}>{item.timeAgo}</Text>
        </View>
        <TouchableOpacity accessibilityRole="button" accessibilityLabel="More options">
          <Text style={styles.moreIcon}>\\u22EF</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.postText}>{item.text}</Text>

      <View style={styles.postImage}>
        <Text style={styles.postImageEmoji}>{item.image}</Text>
      </View>

      <View style={styles.postActions}>
        <TouchableOpacity
          style={styles.postAction}
          onPress={() => toggleLike(item.id)}
          accessibilityRole="button"
          accessibilityLabel={item.liked ? 'Unlike' : 'Like'}
          accessibilityState={{ selected: item.liked }}
        >
          <Text style={[styles.actionIcon, item.liked && styles.likedIcon]}>
            {item.liked ? '\\u2764\\uFE0F' : '\\u2661'}
          </Text>
          <Text style={[styles.actionCount, item.liked && styles.likedCount]}>{item.likes}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.postAction}
          accessibilityRole="button"
          accessibilityLabel={\`\${item.comments} comments\`}
        >
          <Text style={styles.actionIcon}>\\uD83D\\uDCAC</Text>
          <Text style={styles.actionCount}>{item.comments}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.postAction}
          accessibilityRole="button"
          accessibilityLabel="Share"
        >
          <Text style={styles.actionIcon}>\\u2197\\uFE0F</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <View style={styles.topBar}>
        <Text style={styles.screenTitle} accessibilityRole="header">Feed</Text>
      </View>
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  topBar: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12 },
  screenTitle: { fontSize: 28, fontWeight: '700', color: '${t.text}' },
  listContent: { paddingHorizontal: 20, paddingBottom: 40 },
  postCard: { backgroundColor: '${t.surface}', borderRadius: 20, padding: 16, marginBottom: 16 },
  postHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  postAvatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  postAvatarText: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
  postUserInfo: { flex: 1, marginLeft: 12 },
  postUserName: { fontSize: 15, fontWeight: '700', color: '${t.text}' },
  postTime: { fontSize: 12, color: '${t.textSecondary}', marginTop: 2 },
  moreIcon: { fontSize: 20, color: '${t.textSecondary}', paddingHorizontal: 8 },
  postText: { fontSize: 15, color: '${t.text}', lineHeight: 22, marginBottom: 12 },
  postImage: {
    height: 200, borderRadius: 16, backgroundColor: '${t.background}',
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
  },
  postImageEmoji: { fontSize: 64 },
  postActions: { flexDirection: 'row', gap: 20 },
  postAction: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  actionIcon: { fontSize: 18, color: '${t.textSecondary}' },
  likedIcon: { color: '${t.error}' },
  actionCount: { fontSize: 14, fontWeight: '600', color: '${t.textSecondary}' },
  likedCount: { color: '${t.error}' },
});

export default ${name};
`;
  }

  // ── Social Profile Screen ─────────────────────────────────────────

  private generateSocialProfileScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Social profile with stats, bio, and tab bar for posts/media"}
 * Generated by Mokkoi
 */
type TabKey = 'posts' | 'media' | 'likes';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'posts', label: 'Posts' },
  { key: 'media', label: 'Media' },
  { key: 'likes', label: 'Likes' },
];

const SAMPLE_POSTS = Array.from({ length: 6 }, (_, i) => ({
  id: String(i + 1),
  emoji: ['\\uD83C\\uDF05', '\\uD83C\\uDFD4\\uFE0F', '\\uD83C\\uDF0A', '\\uD83C\\uDF3B', '\\uD83C\\uDF04', '\\uD83C\\uDFDE\\uFE0F'][i],
}));

const ${name} = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('posts');
  const [following, setFollowing] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>SC</Text>
          </View>
          <Text style={styles.displayName} accessibilityRole="header">Sarah Chen</Text>
          <Text style={styles.handle}>@sarahchen</Text>
          <Text style={styles.bio}>
            Designer & photographer. Exploring the world one frame at a time. \\u2728
          </Text>

          <View style={styles.statsRow}>
            {[
              { label: 'Posts', value: '248' },
              { label: 'Followers', value: '12.4K' },
              { label: 'Following', value: '892' },
            ].map((s, i) => (
              <TouchableOpacity key={i} style={styles.statItem} accessibilityLabel={\`\${s.value} \${s.label}\`}>
                <Text style={styles.statValue}>{s.value}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.followBtn, following && styles.followingBtn]}
              onPress={() => setFollowing(!following)}
              accessibilityRole="button"
              accessibilityLabel={following ? 'Unfollow' : 'Follow'}
              accessibilityState={{ selected: following }}
            >
              <Text style={[styles.followBtnText, following && styles.followingBtnText]}>
                {following ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.messageBtn} accessibilityRole="button" accessibilityLabel="Message">
              <Text style={styles.messageBtnText}>Message</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.tabBar}>
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tab, activeTab === tab.key && styles.tabActive]}
              onPress={() => setActiveTab(tab.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: activeTab === tab.key }}
            >
              <Text style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.gridContent}>
          {SAMPLE_POSTS.map((post) => (
            <TouchableOpacity key={post.id} style={styles.gridItem} accessibilityRole="button" accessibilityLabel={\`Post \${post.id}\`}>
              <Text style={styles.gridEmoji}>{post.emoji}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollContent: { paddingBottom: 40 },
  profileHeader: { alignItems: 'center', paddingHorizontal: 20, paddingTop: 24 },
  avatar: {
    width: 88, height: 88, borderRadius: 44, backgroundColor: '${t.accent}',
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
  },
  avatarText: { fontSize: 28, fontWeight: '700', color: '#FFFFFF' },
  displayName: { fontSize: 22, fontWeight: '700', color: '${t.text}' },
  handle: { fontSize: 15, color: '${t.textSecondary}', marginTop: 4 },
  bio: { fontSize: 15, color: '${t.text}', textAlign: 'center', lineHeight: 22, marginTop: 12, paddingHorizontal: 20 },
  statsRow: { flexDirection: 'row', marginTop: 20, gap: 32 },
  statItem: { alignItems: 'center' },
  statValue: { fontSize: 18, fontWeight: '700', color: '${t.text}' },
  statLabel: { fontSize: 13, color: '${t.textSecondary}', marginTop: 4 },
  buttonRow: { flexDirection: 'row', marginTop: 20, gap: 12 },
  followBtn: {
    backgroundColor: '${t.primary}', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 32,
  },
  followingBtn: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '${t.border}' },
  followBtnText: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
  followingBtnText: { color: '${t.text}' },
  messageBtn: {
    backgroundColor: '${t.surface}', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 24,
    borderWidth: 1, borderColor: '${t.border}',
  },
  messageBtnText: { fontSize: 15, fontWeight: '600', color: '${t.text}' },
  tabBar: {
    flexDirection: 'row', borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '${t.border}', marginTop: 24,
  },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 14 },
  tabActive: { borderBottomWidth: 2, borderBottomColor: '${t.primary}' },
  tabText: { fontSize: 15, fontWeight: '600', color: '${t.textSecondary}' },
  tabTextActive: { color: '${t.primary}' },
  gridContent: { flexDirection: 'row', flexWrap: 'wrap', padding: 2 },
  gridItem: {
    width: '33.33%', aspectRatio: 1, padding: 2,
  },
  gridEmoji: {
    flex: 1, fontSize: 40, backgroundColor: '${t.surface}', borderRadius: 4,
    textAlign: 'center', textAlignVertical: 'center', lineHeight: 120, overflow: 'hidden',
  },
});

export default ${name};
`;
  }

  // ── Workout Tracker Screen ─────────────────────────────────────────

  private generateWorkoutTrackerScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  FlatList,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Workout tracker with exercises, sets/reps, and timer"}
 * Generated by Mokkoi
 */
interface ExerciseSet {
  set: number;
  reps: number;
  weight: string;
  done: boolean;
}

interface Exercise {
  id: string;
  name: string;
  muscle: string;
  sets: ExerciseSet[];
}

const WORKOUT: Exercise[] = [
  {
    id: '1', name: 'Bench Press', muscle: 'Chest',
    sets: [
      { set: 1, reps: 12, weight: '135 lb', done: true },
      { set: 2, reps: 10, weight: '155 lb', done: true },
      { set: 3, reps: 8, weight: '175 lb', done: false },
    ],
  },
  {
    id: '2', name: 'Barbell Row', muscle: 'Back',
    sets: [
      { set: 1, reps: 12, weight: '95 lb', done: false },
      { set: 2, reps: 10, weight: '115 lb', done: false },
      { set: 3, reps: 8, weight: '135 lb', done: false },
    ],
  },
  {
    id: '3', name: 'Overhead Press', muscle: 'Shoulders',
    sets: [
      { set: 1, reps: 12, weight: '65 lb', done: false },
      { set: 2, reps: 10, weight: '75 lb', done: false },
      { set: 3, reps: 8, weight: '85 lb', done: false },
    ],
  },
];

const ${name} = () => {
  const [exercises] = useState<Exercise[]>(WORKOUT);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => setElapsed((s) => s + 1), 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [running]);

  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return \`\${String(m).padStart(2, '0')}:\${String(sec).padStart(2, '0')}\`;
  };

  const completedSets = exercises.reduce((a, e) => a + e.sets.filter((s) => s.done).length, 0);
  const totalSets = exercises.reduce((a, e) => a + e.sets.length, 0);

  const renderExercise = ({ item }: { item: Exercise }) => (
    <View style={styles.exerciseCard}>
      <View style={styles.exerciseHeader}>
        <View>
          <Text style={styles.exerciseName}>{item.name}</Text>
          <Text style={styles.exerciseMuscle}>{item.muscle}</Text>
        </View>
      </View>
      <View style={styles.setsHeader}>
        <Text style={styles.setCol}>SET</Text>
        <Text style={styles.setCol}>REPS</Text>
        <Text style={styles.setCol}>WEIGHT</Text>
        <Text style={styles.setCol}>\\u2713</Text>
      </View>
      {item.sets.map((s) => (
        <View key={s.set} style={styles.setRow}>
          <Text style={styles.setCell}>{s.set}</Text>
          <Text style={styles.setCell}>{s.reps}</Text>
          <Text style={styles.setCell}>{s.weight}</Text>
          <View style={[styles.checkCircle, s.done && styles.checkCircleDone]}>
            {s.done && <Text style={styles.checkText}>\\u2713</Text>}
          </View>
        </View>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <View style={styles.topBar}>
        <View>
          <Text style={styles.title} accessibilityRole="header">Workout</Text>
          <Text style={styles.subtitle}>{completedSets}/{totalSets} sets completed</Text>
        </View>
        <View style={styles.timerBox}>
          <Text style={styles.timerText} accessibilityLabel={\`Timer: \${fmt(elapsed)}\`}>{fmt(elapsed)}</Text>
        </View>
      </View>

      <FlatList
        data={exercises}
        renderItem={renderExercise}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[styles.startButton, running && styles.pauseButton]}
          onPress={() => setRunning(!running)}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel={running ? 'Pause workout' : 'Start workout'}
        >
          <Text style={styles.startButtonText}>{running ? 'Pause Workout' : 'Start Workout'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  topBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12,
  },
  title: { fontSize: 28, fontWeight: '700', color: '${t.text}' },
  subtitle: { fontSize: 14, color: '${t.textSecondary}', marginTop: 4 },
  timerBox: {
    backgroundColor: '${t.surface}', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 10,
  },
  timerText: { fontSize: 20, fontWeight: '700', color: '${t.accent}', fontVariant: ['tabular-nums'] },
  listContent: { paddingHorizontal: 20, paddingBottom: 100 },
  exerciseCard: {
    backgroundColor: '${t.surface}', borderRadius: 16, padding: 16, marginBottom: 12,
  },
  exerciseHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12,
  },
  exerciseName: { fontSize: 17, fontWeight: '700', color: '${t.text}' },
  exerciseMuscle: { fontSize: 13, color: '${t.textSecondary}', marginTop: 2 },
  setsHeader: {
    flexDirection: 'row', paddingBottom: 8, borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '${t.border}', marginBottom: 4,
  },
  setCol: {
    flex: 1, fontSize: 11, fontWeight: '700', color: '${t.textSecondary}',
    textTransform: 'uppercase', letterSpacing: 0.5, textAlign: 'center',
  },
  setRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '${t.border}',
  },
  setCell: { flex: 1, fontSize: 15, color: '${t.text}', textAlign: 'center', fontWeight: '500' },
  checkCircle: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
  },
  checkCircleDone: {},
  checkText: { fontSize: 18, color: '${t.success}', fontWeight: '700' },
  bottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 32,
    backgroundColor: '${t.background}', borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '${t.border}',
  },
  startButton: {
    backgroundColor: '${t.primary}', borderRadius: 14, paddingVertical: 18, alignItems: 'center',
  },
  pauseButton: { backgroundColor: '${t.error}' },
  startButtonText: { fontSize: 17, fontWeight: '700', color: '#FFFFFF' },
});

export default ${name};
`;
  }

  // ── Transaction History Screen ──────────────────────────────────────

  private generateTransactionHistoryScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  SectionList,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Transaction history with date groups and category icons"}
 * Generated by Mokkoi
 */
interface Transaction {
  id: string;
  title: string;
  category: string;
  icon: string;
  amount: string;
  positive: boolean;
  time: string;
}

interface TransactionSection {
  title: string;
  data: Transaction[];
}

const SECTIONS: TransactionSection[] = [
  {
    title: 'Today',
    data: [
      { id: '1', title: 'Coffee Shop', category: 'Food', icon: '\\u2615', amount: '-\\$4.50', positive: false, time: '9:15 AM' },
      { id: '2', title: 'Salary Deposit', category: 'Income', icon: '\\uD83D\\uDCB0', amount: '+\\$3,200.00', positive: true, time: '8:00 AM' },
    ],
  },
  {
    title: 'Yesterday',
    data: [
      { id: '3', title: 'Uber Ride', category: 'Transport', icon: '\\uD83D\\uDE97', amount: '-\\$18.75', positive: false, time: '6:30 PM' },
      { id: '4', title: 'Amazon', category: 'Shopping', icon: '\\uD83D\\uDCE6', amount: '-\\$49.99', positive: false, time: '2:15 PM' },
      { id: '5', title: 'Transfer from Alex', category: 'Transfer', icon: '\\uD83D\\uDD04', amount: '+\\$50.00', positive: true, time: '11:00 AM' },
    ],
  },
  {
    title: 'March 13',
    data: [
      { id: '6', title: 'Netflix', category: 'Entertainment', icon: '\\uD83C\\uDFAC', amount: '-\\$15.99', positive: false, time: '12:00 AM' },
      { id: '7', title: 'Grocery Store', category: 'Food', icon: '\\uD83D\\uDED2', amount: '-\\$67.32', positive: false, time: '5:45 PM' },
    ],
  },
];

const FILTERS = ['All', 'Income', 'Expense', 'Transfer'];

const ${name} = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const renderTransaction = ({ item }: { item: Transaction }) => (
    <TouchableOpacity
      style={styles.txRow}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={\`\${item.title}, \${item.category}, \${item.amount}, \${item.time}\`}
    >
      <View style={styles.txIcon}>
        <Text style={styles.txEmoji}>{item.icon}</Text>
      </View>
      <View style={styles.txInfo}>
        <Text style={styles.txTitle}>{item.title}</Text>
        <Text style={styles.txCategory}>{item.category} \\u00B7 {item.time}</Text>
      </View>
      <Text style={[styles.txAmount, item.positive && styles.txAmountPositive]}>
        {item.amount}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <View style={styles.header}>
        <Text style={styles.screenTitle} accessibilityRole="header">Transactions</Text>
      </View>

      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterChip, activeFilter === f && styles.filterChipActive]}
            onPress={() => setActiveFilter(f)}
            accessibilityRole="tab"
            accessibilityState={{ selected: activeFilter === f }}
          >
            <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <SectionList
        sections={SECTIONS}
        renderItem={renderTransaction}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionHeader}>{section.title}</Text>
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}' },
  filterRow: { flexDirection: 'row', paddingHorizontal: 20, marginBottom: 8, gap: 8 },
  filterChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '${t.surface}' },
  filterChipActive: { backgroundColor: '${t.primary}' },
  filterText: { fontSize: 14, fontWeight: '600', color: '${t.textSecondary}' },
  filterTextActive: { color: '#FFFFFF' },
  listContent: { paddingHorizontal: 20, paddingBottom: 40 },
  sectionHeader: {
    fontSize: 14, fontWeight: '700', color: '${t.textSecondary}', textTransform: 'uppercase',
    letterSpacing: 0.5, paddingTop: 20, paddingBottom: 8,
  },
  txRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '${t.surface}',
    borderRadius: 14, padding: 14, marginBottom: 8,
  },
  txIcon: {
    width: 44, height: 44, borderRadius: 14, backgroundColor: '${t.background}',
    alignItems: 'center', justifyContent: 'center',
  },
  txEmoji: { fontSize: 20 },
  txInfo: { flex: 1, marginLeft: 12 },
  txTitle: { fontSize: 15, fontWeight: '600', color: '${t.text}' },
  txCategory: { fontSize: 13, color: '${t.textSecondary}', marginTop: 2 },
  txAmount: { fontSize: 16, fontWeight: '700', color: '${t.text}' },
  txAmountPositive: { color: '${t.success}' },
});

export default ${name};
`;
  }

  // ── Wallet / Balance Screen ───────────────────────────────────────

  private generateWalletScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Wallet screen with card display, balance, and actions"}
 * Generated by Mokkoi
 */
interface RecentTx {
  id: string;
  icon: string;
  name: string;
  amount: string;
  positive: boolean;
}

const RECENT: RecentTx[] = [
  { id: '1', icon: '\\uD83D\\uDED2', name: 'Grocery', amount: '-\\$42.50', positive: false },
  { id: '2', icon: '\\uD83D\\uDCB8', name: 'Transfer In', amount: '+\\$200.00', positive: true },
  { id: '3', icon: '\\u2615', name: 'Starbucks', amount: '-\\$5.75', positive: false },
  { id: '4', icon: '\\uD83C\\uDFAC', name: 'Netflix', amount: '-\\$15.99', positive: false },
];

const ${name} = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.screenTitle} accessibilityRole="header">Wallet</Text>

        <View style={styles.card}>
          <View style={styles.cardChip} />
          <Text style={styles.cardLabel}>Total Balance</Text>
          <Text style={styles.cardBalance} accessibilityLabel="Balance: 12,450 dollars and 80 cents">
            \\$12,450.80
          </Text>
          <View style={styles.cardBottom}>
            <Text style={styles.cardNumber}>\\u2022\\u2022\\u2022\\u2022  \\u2022\\u2022\\u2022\\u2022  \\u2022\\u2022\\u2022\\u2022  4289</Text>
            <Text style={styles.cardExpiry}>09/27</Text>
          </View>
        </View>

        <View style={styles.actions}>
          {[
            { icon: '\\u2191', label: 'Send', color: '${t.primary}' },
            { icon: '\\u2193', label: 'Receive', color: '${t.success}' },
            { icon: '\\uD83D\\uDCB3', label: 'Pay', color: '${t.accent}' },
            { icon: '\\u22EF', label: 'More', color: '${t.textSecondary}' },
          ].map((a) => (
            <TouchableOpacity
              key={a.label}
              style={styles.actionBtn}
              accessibilityRole="button"
              accessibilityLabel={a.label}
            >
              <View style={[styles.actionIcon, { backgroundColor: a.color + '1A' }]}>
                <Text style={[styles.actionEmoji, { color: a.color }]}>{a.icon}</Text>
              </View>
              <Text style={styles.actionLabel}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent</Text>
            <TouchableOpacity accessibilityRole="button" accessibilityLabel="View all transactions">
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          {RECENT.map((tx) => (
            <View key={tx.id} style={styles.txRow}>
              <View style={styles.txIcon}><Text style={styles.txEmoji}>{tx.icon}</Text></View>
              <Text style={styles.txName}>{tx.name}</Text>
              <Text style={[styles.txAmount, tx.positive && styles.txPositive]}>{tx.amount}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}', marginTop: 16, marginBottom: 24 },
  card: {
    backgroundColor: '${t.primary}', borderRadius: 20, padding: 24, marginBottom: 24, minHeight: 200,
    justifyContent: 'space-between',
  },
  cardChip: {
    width: 40, height: 28, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.3)', marginBottom: 24,
  },
  cardLabel: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: 4 },
  cardBalance: { fontSize: 36, fontWeight: '800', color: '#FFFFFF', marginBottom: 24 },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between' },
  cardNumber: { fontSize: 14, color: 'rgba(255,255,255,0.6)', letterSpacing: 2 },
  cardExpiry: { fontSize: 14, color: 'rgba(255,255,255,0.6)' },
  actions: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 28 },
  actionBtn: { alignItems: 'center', gap: 8 },
  actionIcon: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  actionEmoji: { fontSize: 22, fontWeight: '700' },
  actionLabel: { fontSize: 13, fontWeight: '600', color: '${t.text}' },
  section: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '${t.text}' },
  seeAll: { fontSize: 14, fontWeight: '600', color: '${t.accent}' },
  txRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '${t.surface}',
    borderRadius: 14, padding: 14, marginBottom: 8,
  },
  txIcon: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: '${t.background}',
    alignItems: 'center', justifyContent: 'center',
  },
  txEmoji: { fontSize: 18 },
  txName: { flex: 1, fontSize: 15, fontWeight: '600', color: '${t.text}', marginLeft: 12 },
  txAmount: { fontSize: 16, fontWeight: '700', color: '${t.text}' },
  txPositive: { color: '${t.success}' },
});

export default ${name};
`;
  }

  // ── Activity Rings / Progress Screen ──────────────────────────────

  private generateActivityRingsScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Activity rings with daily goals and streaks"}
 * Generated by Mokkoi
 */
interface RingData {
  label: string;
  value: number;
  goal: number;
  color: string;
  unit: string;
}

const RINGS: RingData[] = [
  { label: 'Move', value: 420, goal: 600, color: '${t.error}', unit: 'cal' },
  { label: 'Exercise', value: 22, goal: 30, color: '${t.success}', unit: 'min' },
  { label: 'Stand', value: 9, goal: 12, color: '${t.accent}', unit: 'hr' },
];

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const STREAK_DATA = [true, true, true, true, true, false, false];

const ${name} = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.screenTitle} accessibilityRole="header">Activity</Text>
        <Text style={styles.dateText}>Today, March 15</Text>

        <View style={styles.ringsCard}>
          <View style={styles.ringsVisual}>
            {RINGS.map((ring, i) => {
              const pct = Math.min(ring.value / ring.goal, 1);
              const size = 140 - i * 36;
              return (
                <View
                  key={ring.label}
                  style={[styles.ringTrack, { width: size, height: size, borderRadius: size / 2, borderColor: ring.color + '30' }]}
                  accessibilityLabel={\`\${ring.label}: \${ring.value} of \${ring.goal} \${ring.unit}\`}
                >
                  <View style={[styles.ringFill, {
                    width: size, height: size, borderRadius: size / 2, borderColor: ring.color,
                    borderTopColor: pct >= 0.25 ? ring.color : 'transparent',
                    borderRightColor: pct >= 0.5 ? ring.color : 'transparent',
                    borderBottomColor: pct >= 0.75 ? ring.color : 'transparent',
                  }]} />
                </View>
              );
            })}
          </View>
          <View style={styles.ringsLegend}>
            {RINGS.map((ring) => (
              <View key={ring.label} style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: ring.color }]} />
                <View style={styles.legendText}>
                  <Text style={styles.legendLabel}>{ring.label}</Text>
                  <Text style={styles.legendValue}>
                    {ring.value}/{ring.goal} <Text style={styles.legendUnit}>{ring.unit}</Text>
                  </Text>
                </View>
                <Text style={styles.legendPct}>{Math.round((ring.value / ring.goal) * 100)}%</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.streakCard}>
          <Text style={styles.sectionTitle}>Weekly Streak</Text>
          <View style={styles.weekRow}>
            {WEEK_DAYS.map((day, i) => (
              <View key={day} style={styles.dayCol} accessibilityLabel={\`\${day}: \${STREAK_DATA[i] ? 'completed' : 'not completed'}\`}>
                <View style={[styles.dayDot, STREAK_DATA[i] && styles.dayDotActive]} />
                <Text style={styles.dayLabel}>{day}</Text>
              </View>
            ))}
          </View>
          <View style={styles.streakBadge}>
            <Text style={styles.streakNumber}>5</Text>
            <Text style={styles.streakText}>day streak \\uD83D\\uDD25</Text>
          </View>
        </View>

        <View style={styles.goalsCard}>
          <Text style={styles.sectionTitle}>Daily Goals</Text>
          {RINGS.map((ring) => {
            const pct = Math.min(ring.value / ring.goal, 1);
            return (
              <View key={ring.label} style={styles.goalRow}>
                <Text style={styles.goalLabel}>{ring.label}</Text>
                <View style={styles.goalBarTrack}>
                  <View style={[styles.goalBarFill, { width: \`\${pct * 100}%\`, backgroundColor: ring.color }]} />
                </View>
                <Text style={styles.goalValue}>{ring.value}/{ring.goal}</Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}', marginTop: 16 },
  dateText: { fontSize: 15, color: '${t.textSecondary}', marginTop: 4, marginBottom: 24 },
  ringsCard: { backgroundColor: '${t.surface}', borderRadius: 20, padding: 24, marginBottom: 16 },
  ringsVisual: {
    alignItems: 'center', justifyContent: 'center', height: 160, marginBottom: 24,
  },
  ringTrack: {
    position: 'absolute', borderWidth: 10, alignItems: 'center', justifyContent: 'center',
  },
  ringFill: {
    position: 'absolute', borderWidth: 10,
  },
  ringsLegend: { gap: 12 },
  legendItem: { flexDirection: 'row', alignItems: 'center' },
  legendDot: { width: 12, height: 12, borderRadius: 6, marginRight: 12 },
  legendText: { flex: 1 },
  legendLabel: { fontSize: 15, fontWeight: '600', color: '${t.text}' },
  legendValue: { fontSize: 13, color: '${t.textSecondary}', marginTop: 2 },
  legendUnit: { fontSize: 12 },
  legendPct: { fontSize: 15, fontWeight: '700', color: '${t.text}' },
  streakCard: { backgroundColor: '${t.surface}', borderRadius: 20, padding: 24, marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '${t.text}', marginBottom: 16 },
  weekRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  dayCol: { alignItems: 'center', gap: 8 },
  dayDot: {
    width: 32, height: 32, borderRadius: 16, backgroundColor: '${t.border}',
    alignItems: 'center', justifyContent: 'center',
  },
  dayDotActive: { backgroundColor: '${t.success}' },
  dayLabel: { fontSize: 12, color: '${t.textSecondary}', fontWeight: '500' },
  streakBadge: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  streakNumber: { fontSize: 32, fontWeight: '800', color: '${t.accent}' },
  streakText: { fontSize: 16, color: '${t.textSecondary}', fontWeight: '500' },
  goalsCard: { backgroundColor: '${t.surface}', borderRadius: 20, padding: 24, marginBottom: 16 },
  goalRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  goalLabel: { fontSize: 14, fontWeight: '600', color: '${t.text}', width: 72 },
  goalBarTrack: {
    flex: 1, height: 8, borderRadius: 4, backgroundColor: '${t.border}', marginHorizontal: 12,
  },
  goalBarFill: { height: 8, borderRadius: 4 },
  goalValue: { fontSize: 13, color: '${t.textSecondary}', fontWeight: '500', width: 64, textAlign: 'right' },
});

export default ${name};
`;
  }

  // ── Generic Screen ───────────────────────────────────────────────────

  private generateGenericScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;
    const sections = this.buildComponentSections(p.components);

    return `import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Screen"}
 * Generated by Mokkoi
 */
const ${name} = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.screenTitle}>${p.name}</Text>
${p.description ? `        <Text style={styles.subtitle}>${p.description}</Text>` : ""}
${sections}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}', marginTop: 16 },
  subtitle: { fontSize: 15, color: '${t.textSecondary}', marginTop: 4, marginBottom: 24 },
  card: {
    backgroundColor: '${t.surface}',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
  },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '${t.text}', marginBottom: 8 },
  cardText: { fontSize: 14, color: '${t.textSecondary}', lineHeight: 20 },
  button: {
    backgroundColor: '${t.primary}',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  outlineButton: {
    borderWidth: 1,
    borderColor: '${t.primary}',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  outlineButtonText: { fontSize: 16, fontWeight: '600', color: '${t.primary}' },
});

export default ${name};
`;
  }

  private buildComponentSections(components: string[]): string {
    if (!components || components.length === 0) {
      return `        <View style={styles.card}>
          <Text style={styles.cardTitle}>Content</Text>
          <Text style={styles.cardText}>Add components to customize this screen.</Text>
        </View>`;
    }

    return components
      .map((comp) => {
        switch (comp.toLowerCase()) {
          case "header":
            return `        <View style={styles.card}>
          <Text style={styles.cardTitle}>Header</Text>
        </View>`;
          case "button":
            return `        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Action</Text>
        </TouchableOpacity>`;
          case "card":
            return `        <View style={styles.card}>
          <Text style={styles.cardTitle}>Card Title</Text>
          <Text style={styles.cardText}>Card content goes here.</Text>
        </View>`;
          case "text-input":
          case "input":
            return `        <View style={styles.card}>
          <Text style={styles.cardTitle}>Input Field</Text>
        </View>`;
          default:
            return `        <View style={styles.card}>
          <Text style={styles.cardTitle}>${comp}</Text>
          <Text style={styles.cardText}>Custom component placeholder.</Text>
        </View>`;
        }
      })
      .join("\n");
  }
}
