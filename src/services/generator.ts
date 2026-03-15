import type { DesignTokens, ScreenCategory, AppCategory } from "../types.js";

export type Platform = "ios" | "android" | "both";

interface GenerateParams {
  name: string;
  category: ScreenCategory;
  description: string;
  components: string[];
  tokens: DesignTokens;
  appCategory?: AppCategory;
  platform?: Platform;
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
        if (/wallet|balance|fintech/.test(hint) || app === "finance" || app === "fintech")
          return this.generateWalletScreen(params);
        if (/activity|rings|fitness|streak|progress.?ring/.test(hint) || app === "health" || app === "fitness")
          return this.generateActivityRingsScreen(params);
        if (/portfolio|holdings|invest/.test(hint))
          return this.generateInvestmentPortfolioScreen(params);
        if (/analytic|stats|metric|insight/.test(hint))
          return this.generateAnalyticsScreen(params);
        return this.generateDashboardScreen(params);
      case "list":
        if (/notif/.test(hint))
          return this.generateNotificationsScreen(params);
        if (/transaction|payment/.test(hint) || app === "finance" || app === "fintech")
          return this.generateTransactionHistoryScreen(params);
        if (/product|shop|catalog/.test(hint) || app === "ecommerce")
          return this.generateProductListingScreen(params);
        if (/order.?hist|my.?order|past.?order/.test(hint))
          return this.generateOrderHistoryScreen(params);
        if (/wishlist|saved.?item|favorite.?product/.test(hint))
          return this.generateWishlistScreen(params);
        if (/review|rating/.test(hint))
          return this.generateReviewsScreen(params);
        if (/bill|upcoming.?pay/.test(hint))
          return this.generateBillPaymentsScreen(params);
        if (/message|conversation|inbox/.test(hint))
          return this.generateMessagesListScreen(params);
        if (/medication|medicine|pill|prescription/.test(hint))
          return this.generateMedicationTrackerScreen(params);
        if (app === "health" || app === "fitness")
          return this.generateWorkoutTrackerScreen(params);
        if (app === "social")
          return this.generateUserFeedScreen(params);
        return this.generateListScreen(params);
      case "feed":
        if (/notif/.test(hint))
          return this.generateNotificationsScreen(params);
        if (app === "social")
          return this.generateUserFeedScreen(params);
        return this.generateUserFeedScreen(params);
      case "detail":
        if (/product|shop|ecommerce/.test(hint) || app === "ecommerce")
          return this.generateProductDetailScreen(params);
        if (/workout.?detail|exercise.?detail|training.?detail/.test(hint))
          return this.generateWorkoutDetailScreen(params);
        return this.generateDetailScreen(params);
      case "form":
        if (/send.?money|transfer|pay.?someone/.test(hint))
          return this.generateSendMoneyScreen(params);
        if (/create.?post|new.?post|compose/.test(hint))
          return this.generateCreatePostScreen(params);
        if (/nutrition|meal|food.?log|diet/.test(hint))
          return this.generateNutritionLogScreen(params);
        if (/mood|feeling|emotion|journal/.test(hint))
          return this.generateMoodTrackerScreen(params);
        return this.generateFormScreen(params);
      case "onboarding":
        return this.generateOnboardingScreen(params);
      default:
        if (/chat|messag/.test(hint)) return this.generateChatScreen(params);
        if (/search|discover|explore/.test(hint))
          return this.generateSearchScreen(params);
        if (/empty|no.?data|blank|placeholder/.test(hint))
          return this.generateEmptyStateScreen(params);
        if (/workout.?detail|exercise.?list/.test(hint))
          return this.generateWorkoutDetailScreen(params);
        if (/workout|exercise|training/.test(hint))
          return this.generateWorkoutTrackerScreen(params);
        if (/nutrition|meal|food.?log|diet/.test(hint))
          return this.generateNutritionLogScreen(params);
        if (/progress.?stat|body.?measure|weight.?chart/.test(hint))
          return this.generateProgressStatsScreen(params);
        if (/portfolio|holdings|invest/.test(hint))
          return this.generateInvestmentPortfolioScreen(params);
        if (/send.?money|transfer|pay.?someone/.test(hint))
          return this.generateSendMoneyScreen(params);
        if (/bill|upcoming.?pay/.test(hint))
          return this.generateBillPaymentsScreen(params);
        if (/stor(y|ies)|reel/.test(hint))
          return this.generateStoriesViewerScreen(params);
        if (/create.?post|new.?post|compose/.test(hint))
          return this.generateCreatePostScreen(params);
        if (/message.?list|conversation.?list|inbox/.test(hint))
          return this.generateMessagesListScreen(params);
        if (/order.?hist|my.?order|past.?order/.test(hint))
          return this.generateOrderHistoryScreen(params);
        if (/wishlist|saved.?item|favorite.?product/.test(hint))
          return this.generateWishlistScreen(params);
        if (/review|rating/.test(hint))
          return this.generateReviewsScreen(params);
        if (/medication|medicine|pill|prescription/.test(hint))
          return this.generateMedicationTrackerScreen(params);
        if (/mood|feeling|emotion|journal/.test(hint))
          return this.generateMoodTrackerScreen(params);
        if (/sleep|bedtime|rest.?track/.test(hint))
          return this.generateSleepTrackerScreen(params);
        if (/qr|scan|barcode/.test(hint))
          return this.generateQrScannerScreen(params);
        if (/map|location|nearby|places/.test(hint))
          return this.generateMapLocationScreen(params);
        if (/gallery|photo.?grid|album|media.?grid/.test(hint))
          return this.generateMediaGalleryScreen(params);
        if (/calendar|schedule|event|agenda/.test(hint))
          return this.generateCalendarScreen(params);
        if (/analytic|stats|metric|insight/.test(hint))
          return this.generateAnalyticsScreen(params);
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
      case "fitness":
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
      case "fintech":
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

  // ── Workout Detail Screen (Fitness) ──────────────────────────────────

  private generateWorkoutDetailScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Workout detail with exercise list, sets/reps, and rest timer"}
 * Generated by Mokkoi
 */
interface Exercise {
  id: string;
  name: string;
  sets: { reps: number; weight: number; completed: boolean }[];
  restSeconds: number;
}

const EXERCISES: Exercise[] = [
  { id: '1', name: 'Barbell Squat', sets: [{ reps: 8, weight: 135, completed: true }, { reps: 8, weight: 155, completed: true }, { reps: 6, weight: 175, completed: false }, { reps: 6, weight: 175, completed: false }], restSeconds: 90 },
  { id: '2', name: 'Romanian Deadlift', sets: [{ reps: 10, weight: 115, completed: true }, { reps: 10, weight: 135, completed: false }, { reps: 10, weight: 135, completed: false }], restSeconds: 75 },
  { id: '3', name: 'Leg Press', sets: [{ reps: 12, weight: 200, completed: false }, { reps: 12, weight: 220, completed: false }, { reps: 10, weight: 240, completed: false }], restSeconds: 60 },
  { id: '4', name: 'Walking Lunges', sets: [{ reps: 12, weight: 40, completed: false }, { reps: 12, weight: 40, completed: false }, { reps: 12, weight: 40, completed: false }], restSeconds: 60 },
  { id: '5', name: 'Calf Raises', sets: [{ reps: 15, weight: 80, completed: false }, { reps: 15, weight: 80, completed: false }, { reps: 15, weight: 80, completed: false }], restSeconds: 45 },
];

const ${name} = () => {
  const [restTimer, setRestTimer] = useState<number | null>(null);
  const completedSets = EXERCISES.reduce((sum, ex) => sum + ex.sets.filter(s => s.completed).length, 0);
  const totalSets = EXERCISES.reduce((sum, ex) => sum + ex.sets.length, 0);
  const progress = totalSets > 0 ? completedSets / totalSets : 0;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} accessibilityRole="button" accessibilityLabel="Go back">
            <Text style={styles.backIcon}>\\u2190</Text>
          </TouchableOpacity>
          <View style={styles.headerText}>
            <Text style={styles.screenTitle} accessibilityRole="header">Leg Day</Text>
            <Text style={styles.subtitle}>5 exercises \\u00b7 ~45 min</Text>
          </View>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>Progress</Text>
            <Text style={styles.progressValue}>{completedSets}/{totalSets} sets</Text>
          </View>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: \\\`\\\${Math.round(progress * 100)}%\\\` }]} />
          </View>
        </View>

        {restTimer !== null && (
          <View style={styles.restCard}>
            <Text style={styles.restLabel}>Rest Timer</Text>
            <Text style={styles.restTime}>{restTimer}s</Text>
            <TouchableOpacity style={styles.skipButton} onPress={() => setRestTimer(null)} accessibilityRole="button">
              <Text style={styles.skipButtonText}>Skip Rest</Text>
            </TouchableOpacity>
          </View>
        )}

        {EXERCISES.map((exercise) => (
          <View key={exercise.id} style={styles.exerciseCard}>
            <View style={styles.exerciseHeader}>
              <Text style={styles.exerciseName}>{exercise.name}</Text>
              <Text style={styles.restInfo}>Rest: {exercise.restSeconds}s</Text>
            </View>
            <View style={styles.setsHeader}>
              <Text style={[styles.setCol, styles.setHeaderText]}>Set</Text>
              <Text style={[styles.setCol, styles.setHeaderText]}>Reps</Text>
              <Text style={[styles.setCol, styles.setHeaderText]}>Weight</Text>
              <Text style={[styles.checkCol, styles.setHeaderText]}>\\u2713</Text>
            </View>
            {exercise.sets.map((set, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.setRow, set.completed && styles.setCompleted]}
                accessibilityRole="button"
                accessibilityLabel={\\\`Set \\\${i + 1}: \\\${set.reps} reps at \\\${set.weight} lbs, \\\${set.completed ? 'completed' : 'not completed'}\\\`}
              >
                <Text style={[styles.setCol, styles.setText]}>{i + 1}</Text>
                <Text style={[styles.setCol, styles.setText]}>{set.reps}</Text>
                <Text style={[styles.setCol, styles.setText]}>{set.weight} lbs</Text>
                <View style={[styles.checkCol, styles.checkBox, set.completed && styles.checkBoxDone]}>
                  {set.completed && <Text style={styles.checkMark}>\\u2713</Text>}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ))}

        <TouchableOpacity style={styles.finishButton} accessibilityRole="button" accessibilityLabel="Finish workout">
          <Text style={styles.finishButtonText}>Finish Workout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: Platform.OS === 'ios' ? 8 : 16, marginBottom: 20 },
  backButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: '${t.surface}', alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 20, color: '${t.text}' },
  headerText: { marginLeft: 12 },
  screenTitle: { fontSize: 24, fontWeight: '700', color: '${t.text}' },
  subtitle: { fontSize: 14, color: '${t.textSecondary}', marginTop: 2 },
  progressCard: { backgroundColor: '${t.surface}', borderRadius: 16, padding: 16, marginBottom: 16 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  progressLabel: { fontSize: 14, fontWeight: '600', color: '${t.text}' },
  progressValue: { fontSize: 14, color: '${t.textSecondary}' },
  progressBarBg: { height: 8, borderRadius: 4, backgroundColor: '${t.border}' },
  progressBarFill: { height: 8, borderRadius: 4, backgroundColor: '${t.success}' },
  restCard: { backgroundColor: '${t.primary}', borderRadius: 16, padding: 20, alignItems: 'center', marginBottom: 16 },
  restLabel: { fontSize: 14, color: '#FFFFFF', opacity: 0.8 },
  restTime: { fontSize: 48, fontWeight: '700', color: '#FFFFFF', marginVertical: 8 },
  skipButton: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 8, paddingVertical: 8, paddingHorizontal: 20 },
  skipButtonText: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
  exerciseCard: { backgroundColor: '${t.surface}', borderRadius: 16, padding: 16, marginBottom: 12 },
  exerciseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  exerciseName: { fontSize: 16, fontWeight: '700', color: '${t.text}' },
  restInfo: { fontSize: 12, color: '${t.textSecondary}' },
  setsHeader: { flexDirection: 'row', paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: '${t.border}' },
  setHeaderText: { fontSize: 12, fontWeight: '600', color: '${t.textSecondary}' },
  setRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  setCompleted: { opacity: 0.5 },
  setCol: { flex: 1, textAlign: 'center' },
  setText: { fontSize: 14, color: '${t.text}' },
  checkCol: { width: 36, alignItems: 'center' },
  checkBox: { width: 24, height: 24, borderRadius: 6, borderWidth: 2, borderColor: '${t.border}', alignItems: 'center', justifyContent: 'center' },
  checkBoxDone: { backgroundColor: '${t.success}', borderColor: '${t.success}' },
  checkMark: { fontSize: 14, color: '#FFFFFF', fontWeight: '700' },
  finishButton: { backgroundColor: '${t.success}', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
  finishButtonText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});

export default ${name};
`;
  }

  // ── Nutrition / Meal Log Screen (Fitness) ──────────────────────────

  private generateNutritionLogScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Nutrition and meal log with calorie summary and macro tracking"}
 * Generated by Mokkoi
 */
interface Meal {
  id: string;
  type: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  time: string;
}

const MEALS: Meal[] = [
  { id: '1', type: 'Breakfast', name: 'Oatmeal with Berries', calories: 350, protein: 12, carbs: 55, fat: 8, time: '7:30 AM' },
  { id: '2', type: 'Snack', name: 'Protein Shake', calories: 180, protein: 30, carbs: 8, fat: 3, time: '10:00 AM' },
  { id: '3', type: 'Lunch', name: 'Grilled Chicken Salad', calories: 480, protein: 42, carbs: 22, fat: 18, time: '12:30 PM' },
  { id: '4', type: 'Snack', name: 'Greek Yogurt & Nuts', calories: 220, protein: 15, carbs: 12, fat: 14, time: '3:00 PM' },
  { id: '5', type: 'Dinner', name: 'Salmon with Rice & Veggies', calories: 620, protein: 38, carbs: 52, fat: 22, time: '7:00 PM' },
];

const ${name} = () => {
  const totalCalories = MEALS.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = MEALS.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = MEALS.reduce((sum, m) => sum + m.carbs, 0);
  const totalFat = MEALS.reduce((sum, m) => sum + m.fat, 0);
  const calorieGoal = 2200;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.screenTitle} accessibilityRole="header">Nutrition</Text>
        <Text style={styles.subtitle}>Today's meal log</Text>

        <View style={styles.summaryCard}>
          <View style={styles.calorieRow}>
            <View>
              <Text style={styles.calorieValue}>{totalCalories}</Text>
              <Text style={styles.calorieLabel}>of {calorieGoal} cal</Text>
            </View>
            <View style={styles.macroChartPlaceholder} accessibilityLabel={\\\`Macros: \\\${totalProtein}g protein, \\\${totalCarbs}g carbs, \\\${totalFat}g fat\\\`}>
              <View style={[styles.macroRing, { borderColor: '${t.primary}' }]}>
                <Text style={styles.macroPercent}>{Math.round((totalCalories / calorieGoal) * 100)}%</Text>
              </View>
            </View>
          </View>
          <View style={styles.macroRow}>
            <View style={styles.macroItem}>
              <View style={[styles.macroDot, { backgroundColor: '${t.primary}' }]} />
              <Text style={styles.macroName}>Protein</Text>
              <Text style={styles.macroValue}>{totalProtein}g</Text>
            </View>
            <View style={styles.macroItem}>
              <View style={[styles.macroDot, { backgroundColor: '${t.accent}' }]} />
              <Text style={styles.macroName}>Carbs</Text>
              <Text style={styles.macroValue}>{totalCarbs}g</Text>
            </View>
            <View style={styles.macroItem}>
              <View style={[styles.macroDot, { backgroundColor: '${t.error}' }]} />
              <Text style={styles.macroName}>Fat</Text>
              <Text style={styles.macroValue}>{totalFat}g</Text>
            </View>
          </View>
        </View>

        {MEALS.map((meal) => (
          <TouchableOpacity key={meal.id} style={styles.mealCard} activeOpacity={0.7} accessibilityRole="button" accessibilityLabel={\\\`\\\${meal.type}: \\\${meal.name}, \\\${meal.calories} calories\\\`}>
            <View style={styles.mealHeader}>
              <Text style={styles.mealType}>{meal.type}</Text>
              <Text style={styles.mealTime}>{meal.time}</Text>
            </View>
            <Text style={styles.mealName}>{meal.name}</Text>
            <View style={styles.mealMacros}>
              <Text style={styles.mealCalories}>{meal.calories} cal</Text>
              <Text style={styles.mealMacro}>P: {meal.protein}g</Text>
              <Text style={styles.mealMacro}>C: {meal.carbs}g</Text>
              <Text style={styles.mealMacro}>F: {meal.fat}g</Text>
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.addButton} accessibilityRole="button" accessibilityLabel="Log a meal">
          <Text style={styles.addButtonText}>+ Log Meal</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}', marginTop: Platform.OS === 'ios' ? 8 : 16 },
  subtitle: { fontSize: 15, color: '${t.textSecondary}', marginTop: 4, marginBottom: 20 },
  summaryCard: { backgroundColor: '${t.surface}', borderRadius: 16, padding: 20, marginBottom: 20 },
  calorieRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  calorieValue: { fontSize: 36, fontWeight: '700', color: '${t.text}' },
  calorieLabel: { fontSize: 14, color: '${t.textSecondary}', marginTop: 2 },
  macroChartPlaceholder: { width: 80, height: 80, alignItems: 'center', justifyContent: 'center' },
  macroRing: { width: 80, height: 80, borderRadius: 40, borderWidth: 6, alignItems: 'center', justifyContent: 'center' },
  macroPercent: { fontSize: 18, fontWeight: '700', color: '${t.text}' },
  macroRow: { flexDirection: 'row', justifyContent: 'space-around' },
  macroItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  macroDot: { width: 8, height: 8, borderRadius: 4 },
  macroName: { fontSize: 13, color: '${t.textSecondary}' },
  macroValue: { fontSize: 13, fontWeight: '600', color: '${t.text}' },
  mealCard: { backgroundColor: '${t.surface}', borderRadius: 12, padding: 16, marginBottom: 8 },
  mealHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  mealType: { fontSize: 12, fontWeight: '600', color: '${t.accent}', textTransform: 'uppercase' },
  mealTime: { fontSize: 12, color: '${t.textSecondary}' },
  mealName: { fontSize: 16, fontWeight: '600', color: '${t.text}', marginBottom: 8 },
  mealMacros: { flexDirection: 'row', gap: 12 },
  mealCalories: { fontSize: 13, fontWeight: '600', color: '${t.primary}' },
  mealMacro: { fontSize: 13, color: '${t.textSecondary}' },
  addButton: { backgroundColor: '${t.primary}', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
  addButtonText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});

export default ${name};
`;
  }

  // ── Progress Stats Screen (Fitness) ────────────────────────────────

  private generateProgressStatsScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Progress stats with weight tracking, body measurements, and photos"}
 * Generated by Mokkoi
 */
interface Measurement {
  label: string;
  current: string;
  previous: string;
  change: string;
  positive: boolean;
}

const MEASUREMENTS: Measurement[] = [
  { label: 'Weight', current: '172 lbs', previous: '178 lbs', change: '-6 lbs', positive: true },
  { label: 'Body Fat', current: '18.2%', previous: '20.1%', change: '-1.9%', positive: true },
  { label: 'Chest', current: '40 in', previous: '39 in', change: '+1 in', positive: true },
  { label: 'Waist', current: '32 in', previous: '34 in', change: '-2 in', positive: true },
  { label: 'Arms', current: '14.5 in', previous: '14 in', change: '+0.5 in', positive: true },
  { label: 'Thighs', current: '23 in', previous: '22 in', change: '+1 in', positive: true },
];

const WEIGHT_HISTORY = [
  { week: 'W1', value: 178 },
  { week: 'W2', value: 177 },
  { week: 'W3', value: 176 },
  { week: 'W4', value: 175 },
  { week: 'W5', value: 174 },
  { week: 'W6', value: 173 },
  { week: 'W7', value: 172 },
  { week: 'W8', value: 172 },
];

const ${name} = () => {
  const [activeTab, setActiveTab] = useState<'stats' | 'photos'>('stats');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.screenTitle} accessibilityRole="header">Progress</Text>
        <Text style={styles.subtitle}>Track your transformation</Text>

        <View style={styles.tabBar}>
          <TouchableOpacity style={[styles.tab, activeTab === 'stats' && styles.tabActive]} onPress={() => setActiveTab('stats')} accessibilityRole="tab" accessibilityState={{ selected: activeTab === 'stats' }}>
            <Text style={[styles.tabText, activeTab === 'stats' && styles.tabTextActive]}>Stats</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, activeTab === 'photos' && styles.tabActive]} onPress={() => setActiveTab('photos')} accessibilityRole="tab" accessibilityState={{ selected: activeTab === 'photos' }}>
            <Text style={[styles.tabText, activeTab === 'photos' && styles.tabTextActive]}>Photos</Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'stats' ? (
          <>
            <View style={styles.chartCard}>
              <Text style={styles.chartTitle}>Weight Trend</Text>
              <View style={styles.chartArea} accessibilityLabel="Weight chart showing 8-week downward trend from 178 to 172 lbs">
                <View style={styles.chartBars}>
                  {WEIGHT_HISTORY.map((point, i) => (
                    <View key={i} style={styles.chartBarCol}>
                      <View style={[styles.chartBar, { height: Math.max(8, ((point.value - 168) / 12) * 80) }]} />
                      <Text style={styles.chartLabel}>{point.week}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Body Measurements</Text>
            {MEASUREMENTS.map((m, i) => (
              <View key={i} style={styles.measureRow}>
                <Text style={styles.measureLabel}>{m.label}</Text>
                <Text style={styles.measureCurrent}>{m.current}</Text>
                <Text style={[styles.measureChange, m.positive ? styles.positive : styles.negative]}>{m.change}</Text>
              </View>
            ))}
          </>
        ) : (
          <View style={styles.photosSection}>
            <View style={styles.photoComparison}>
              <View style={styles.photoPlaceholder}>
                <Text style={styles.photoLabel}>Before</Text>
                <Text style={styles.photoDate}>Jan 1, 2026</Text>
              </View>
              <View style={styles.photoPlaceholder}>
                <Text style={styles.photoLabel}>After</Text>
                <Text style={styles.photoDate}>Mar 15, 2026</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.addPhotoButton} accessibilityRole="button" accessibilityLabel="Add progress photo">
              <Text style={styles.addPhotoText}>+ Add Photo</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}', marginTop: Platform.OS === 'ios' ? 8 : 16 },
  subtitle: { fontSize: 15, color: '${t.textSecondary}', marginTop: 4, marginBottom: 20 },
  tabBar: { flexDirection: 'row', backgroundColor: '${t.surface}', borderRadius: 12, padding: 4, marginBottom: 20 },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  tabActive: { backgroundColor: '${t.primary}' },
  tabText: { fontSize: 14, fontWeight: '600', color: '${t.textSecondary}' },
  tabTextActive: { color: '#FFFFFF' },
  chartCard: { backgroundColor: '${t.surface}', borderRadius: 16, padding: 20, marginBottom: 20 },
  chartTitle: { fontSize: 16, fontWeight: '600', color: '${t.text}', marginBottom: 16 },
  chartArea: { height: 120 },
  chartBars: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 100 },
  chartBarCol: { alignItems: 'center', flex: 1 },
  chartBar: { width: 20, backgroundColor: '${t.primary}', borderRadius: 4, marginBottom: 8 },
  chartLabel: { fontSize: 10, color: '${t.textSecondary}' },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '${t.text}', marginBottom: 12 },
  measureRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '${t.surface}', borderRadius: 12, padding: 16, marginBottom: 8 },
  measureLabel: { flex: 1, fontSize: 14, color: '${t.text}' },
  measureCurrent: { fontSize: 14, fontWeight: '600', color: '${t.text}', marginRight: 12 },
  measureChange: { fontSize: 13, fontWeight: '600', minWidth: 60, textAlign: 'right' },
  positive: { color: '${t.success}' },
  negative: { color: '${t.error}' },
  photosSection: { marginTop: 4 },
  photoComparison: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  photoPlaceholder: { flex: 1, aspectRatio: 0.75, backgroundColor: '${t.surface}', borderRadius: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '${t.border}', borderStyle: 'dashed' },
  photoLabel: { fontSize: 16, fontWeight: '600', color: '${t.text}' },
  photoDate: { fontSize: 12, color: '${t.textSecondary}', marginTop: 4 },
  addPhotoButton: { backgroundColor: '${t.surface}', borderWidth: 1, borderColor: '${t.primary}', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  addPhotoText: { fontSize: 16, fontWeight: '600', color: '${t.primary}' },
});

export default ${name};
`;
  }

  // ── Investment Portfolio Screen (Fintech) ───────────────────────────

  private generateInvestmentPortfolioScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Investment portfolio with holdings list and gain/loss tracking"}
 * Generated by Mokkoi
 */
interface Holding {
  id: string;
  symbol: string;
  name: string;
  shares: number;
  price: number;
  change: number;
  changePercent: number;
  value: number;
}

const HOLDINGS: Holding[] = [
  { id: '1', symbol: 'AAPL', name: 'Apple Inc.', shares: 25, price: 189.42, change: 3.21, changePercent: 1.72, value: 4735.50 },
  { id: '2', symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 10, price: 141.80, change: -1.45, changePercent: -1.01, value: 1418.00 },
  { id: '3', symbol: 'MSFT', name: 'Microsoft Corp.', shares: 15, price: 378.91, change: 5.60, changePercent: 1.50, value: 5683.65 },
  { id: '4', symbol: 'AMZN', name: 'Amazon.com Inc.', shares: 20, price: 178.25, change: 2.10, changePercent: 1.19, value: 3565.00 },
  { id: '5', symbol: 'TSLA', name: 'Tesla Inc.', shares: 12, price: 248.50, change: -4.30, changePercent: -1.70, value: 2982.00 },
  { id: '6', symbol: 'VOO', name: 'Vanguard S&P 500', shares: 8, price: 452.18, change: 2.85, changePercent: 0.63, value: 3617.44 },
];

const ${name} = () => {
  const totalValue = HOLDINGS.reduce((sum, h) => sum + h.value, 0);
  const totalChange = HOLDINGS.reduce((sum, h) => sum + (h.change * h.shares), 0);
  const totalChangePercent = (totalChange / (totalValue - totalChange)) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.screenTitle} accessibilityRole="header">Portfolio</Text>

        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>Total Value</Text>
          <Text style={styles.totalValue} accessibilityLabel={\\\`Total portfolio value: \\\${totalValue.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}\\\`}>
            \\\${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </Text>
          <View style={styles.changeRow}>
            <Text style={[styles.changeText, totalChange >= 0 ? styles.positive : styles.negative]}>
              {totalChange >= 0 ? '+' : ''}\\\${totalChange.toFixed(2)} ({totalChangePercent.toFixed(2)}%)
            </Text>
            <Text style={styles.changeLabel}>Today</Text>
          </View>
        </View>

        <View style={styles.chartPlaceholder} accessibilityLabel="Portfolio performance chart">
          <View style={styles.chartLine} />
          <Text style={styles.chartPlaceholderText}>Portfolio Chart</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Holdings</Text>
          <Text style={styles.holdingCount}>{HOLDINGS.length} assets</Text>
        </View>

        {HOLDINGS.map((holding) => (
          <TouchableOpacity key={holding.id} style={styles.holdingRow} activeOpacity={0.7} accessibilityRole="button" accessibilityLabel={\\\`\\\${holding.name}, \\\${holding.shares} shares at \\\${holding.price} dollars, \\\${holding.changePercent > 0 ? 'up' : 'down'} \\\${Math.abs(holding.changePercent)}%\\\`}>
            <View style={styles.holdingSymbolBadge}>
              <Text style={styles.holdingSymbol}>{holding.symbol}</Text>
            </View>
            <View style={styles.holdingInfo}>
              <Text style={styles.holdingName} numberOfLines={1}>{holding.name}</Text>
              <Text style={styles.holdingShares}>{holding.shares} shares</Text>
            </View>
            <View style={styles.holdingValues}>
              <Text style={styles.holdingValue}>\\\${holding.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}</Text>
              <Text style={[styles.holdingChange, holding.changePercent >= 0 ? styles.positive : styles.negative]}>
                {holding.changePercent >= 0 ? '+' : ''}{holding.changePercent.toFixed(2)}%
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}', marginTop: Platform.OS === 'ios' ? 8 : 16, marginBottom: 20 },
  totalCard: { backgroundColor: '${t.surface}', borderRadius: 16, padding: 24, marginBottom: 16 },
  totalLabel: { fontSize: 14, color: '${t.textSecondary}' },
  totalValue: { fontSize: 36, fontWeight: '700', color: '${t.text}', marginTop: 4 },
  changeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  changeText: { fontSize: 15, fontWeight: '600' },
  changeLabel: { fontSize: 13, color: '${t.textSecondary}' },
  positive: { color: '${t.success}' },
  negative: { color: '${t.error}' },
  chartPlaceholder: { backgroundColor: '${t.surface}', borderRadius: 16, height: 160, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  chartLine: { position: 'absolute', width: '80%', height: 2, backgroundColor: '${t.primary}', opacity: 0.3 },
  chartPlaceholderText: { fontSize: 14, color: '${t.textSecondary}' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '${t.text}' },
  holdingCount: { fontSize: 13, color: '${t.textSecondary}' },
  holdingRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '${t.surface}', borderRadius: 12, padding: 16, marginBottom: 8 },
  holdingSymbolBadge: { width: 48, height: 48, borderRadius: 12, backgroundColor: '${t.background}', alignItems: 'center', justifyContent: 'center' },
  holdingSymbol: { fontSize: 13, fontWeight: '700', color: '${t.primary}' },
  holdingInfo: { flex: 1, marginLeft: 12 },
  holdingName: { fontSize: 15, fontWeight: '600', color: '${t.text}' },
  holdingShares: { fontSize: 13, color: '${t.textSecondary}', marginTop: 2 },
  holdingValues: { alignItems: 'flex-end' },
  holdingValue: { fontSize: 15, fontWeight: '600', color: '${t.text}' },
  holdingChange: { fontSize: 13, fontWeight: '500', marginTop: 2 },
});

export default ${name};
`;
  }

  // ── Send Money Screen (Fintech) ────────────────────────────────────

  private generateSendMoneyScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Send money with recipient selection, amount entry, and recent contacts"}
 * Generated by Mokkoi
 */
interface Recipient {
  id: string;
  name: string;
  initials: string;
  color: string;
}

const RECENT_RECIPIENTS: Recipient[] = [
  { id: '1', name: 'Sarah', initials: 'SA', color: '${t.primary}' },
  { id: '2', name: 'Mike', initials: 'MI', color: '${t.accent}' },
  { id: '3', name: 'Emma', initials: 'EM', color: '${t.success}' },
  { id: '4', name: 'Alex', initials: 'AL', color: '#8B5CF6' },
  { id: '5', name: 'Lisa', initials: 'LI', color: '${t.error}' },
];

const ${name} = () => {
  const [amount, setAmount] = useState('');
  const [selectedRecipient, setSelectedRecipient] = useState<string | null>(null);
  const [note, setNote] = useState('');

  const keypadNumbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '\\u232B'];

  const handleKeyPress = (key: string) => {
    if (key === '\\u232B') {
      setAmount(prev => prev.slice(0, -1));
    } else if (key === '.' && amount.includes('.')) {
      return;
    } else {
      setAmount(prev => prev + key);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} accessibilityRole="button" accessibilityLabel="Go back">
            <Text style={styles.backIcon}>\\u2190</Text>
          </TouchableOpacity>
          <Text style={styles.screenTitle} accessibilityRole="header">Send Money</Text>
          <View style={styles.placeholder} />
        </View>

        <View style={styles.amountSection}>
          <Text style={styles.currencySign}>$</Text>
          <Text style={styles.amountText} accessibilityLabel={\\\`Amount: \\\${amount || '0'} dollars\\\`}>
            {amount || '0'}
          </Text>
        </View>

        <View style={styles.recipientSection}>
          <Text style={styles.sectionLabel}>Recent</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.recipientList}>
            {RECENT_RECIPIENTS.map((r) => (
              <TouchableOpacity
                key={r.id}
                style={[styles.recipientItem, selectedRecipient === r.id && styles.recipientSelected]}
                onPress={() => setSelectedRecipient(r.id)}
                accessibilityRole="button"
                accessibilityLabel={r.name}
                accessibilityState={{ selected: selectedRecipient === r.id }}
              >
                <View style={[styles.recipientAvatar, { backgroundColor: r.color }]}>
                  <Text style={styles.recipientInitials}>{r.initials}</Text>
                </View>
                <Text style={styles.recipientName}>{r.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <TextInput
          style={styles.noteInput}
          placeholder="Add a note..."
          placeholderTextColor="${t.textSecondary}"
          value={note}
          onChangeText={setNote}
        />

        <View style={styles.keypad}>
          {keypadNumbers.map((key) => (
            <TouchableOpacity key={key} style={styles.keypadButton} onPress={() => handleKeyPress(key)} accessibilityRole="button" accessibilityLabel={key === '\\u232B' ? 'Delete' : key}>
              <Text style={styles.keypadText}>{key}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.sendButton, (!amount || !selectedRecipient) && styles.sendButtonDisabled]}
          disabled={!amount || !selectedRecipient}
          accessibilityRole="button"
          accessibilityLabel="Send money"
        >
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: Platform.OS === 'ios' ? 8 : 16, marginBottom: 24 },
  backButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: '${t.surface}', alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 20, color: '${t.text}' },
  screenTitle: { fontSize: 18, fontWeight: '600', color: '${t.text}' },
  placeholder: { width: 44 },
  amountSection: { flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-start', marginBottom: 32 },
  currencySign: { fontSize: 28, fontWeight: '600', color: '${t.textSecondary}', marginTop: 8 },
  amountText: { fontSize: 56, fontWeight: '700', color: '${t.text}', marginLeft: 4 },
  recipientSection: { marginBottom: 20 },
  sectionLabel: { fontSize: 14, fontWeight: '600', color: '${t.textSecondary}', marginBottom: 12 },
  recipientList: { gap: 16, paddingRight: 20 },
  recipientItem: { alignItems: 'center', opacity: 0.6 },
  recipientSelected: { opacity: 1 },
  recipientAvatar: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  recipientInitials: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  recipientName: { fontSize: 12, color: '${t.text}' },
  noteInput: { backgroundColor: '${t.surface}', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '${t.text}', marginBottom: 20 },
  keypad: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginBottom: 20 },
  keypadButton: { width: '30%', paddingVertical: 16, alignItems: 'center', backgroundColor: '${t.surface}', borderRadius: 12 },
  keypadText: { fontSize: 24, fontWeight: '600', color: '${t.text}' },
  sendButton: { backgroundColor: '${t.primary}', borderRadius: 12, paddingVertical: 16, alignItems: 'center' },
  sendButtonDisabled: { opacity: 0.4 },
  sendButtonText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});

export default ${name};
`;
  }

  // ── Bill Payments Screen (Fintech) ─────────────────────────────────

  private generateBillPaymentsScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Bill payments with upcoming bills, payment history, and scheduling"}
 * Generated by Mokkoi
 */
interface Bill {
  id: string;
  name: string;
  amount: string;
  dueDate: string;
  icon: string;
  status: 'upcoming' | 'paid' | 'overdue';
  autopay: boolean;
}

const BILLS: Bill[] = [
  { id: '1', name: 'Electric Company', amount: '\\$127.50', dueDate: 'Mar 18', icon: '\\u26A1', status: 'upcoming', autopay: true },
  { id: '2', name: 'Internet Provider', amount: '\\$79.99', dueDate: 'Mar 20', icon: '\\uD83C\\uDF10', status: 'upcoming', autopay: true },
  { id: '3', name: 'Car Insurance', amount: '\\$189.00', dueDate: 'Mar 22', icon: '\\uD83D\\uDE97', status: 'upcoming', autopay: false },
  { id: '4', name: 'Rent', amount: '\\$1,850.00', dueDate: 'Apr 1', icon: '\\uD83C\\uDFE0', status: 'upcoming', autopay: false },
  { id: '5', name: 'Phone Bill', amount: '\\$65.00', dueDate: 'Mar 10', icon: '\\uD83D\\uDCF1', status: 'paid', autopay: true },
  { id: '6', name: 'Streaming Service', amount: '\\$15.99', dueDate: 'Mar 8', icon: '\\uD83C\\uDFAC', status: 'paid', autopay: true },
  { id: '7', name: 'Gym Membership', amount: '\\$49.99', dueDate: 'Mar 5', icon: '\\uD83C\\uDFCB\\uFE0F', status: 'paid', autopay: true },
];

const ${name} = () => {
  const upcoming = BILLS.filter(b => b.status === 'upcoming');
  const paid = BILLS.filter(b => b.status === 'paid');
  const totalUpcoming = upcoming.reduce((sum, b) => sum + parseFloat(b.amount.replace(/[\\$,]/g, '')), 0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.screenTitle} accessibilityRole="header">Bills</Text>
        <Text style={styles.subtitle}>Manage your payments</Text>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Due This Month</Text>
          <Text style={styles.summaryAmount} accessibilityLabel={\\\`Total due: \\\${totalUpcoming.toFixed(2)} dollars\\\`}>
            {'$'}{totalUpcoming.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </Text>
          <Text style={styles.summaryDetail}>{upcoming.length} upcoming payments</Text>
        </View>

        <Text style={styles.sectionTitle}>Upcoming</Text>
        {upcoming.map((bill) => (
          <TouchableOpacity key={bill.id} style={styles.billRow} activeOpacity={0.7} accessibilityRole="button" accessibilityLabel={\\\`\\\${bill.name}, \\\${bill.amount}, due \\\${bill.dueDate}\\\`}>
            <View style={styles.billIcon}>
              <Text style={styles.billEmoji}>{bill.icon}</Text>
            </View>
            <View style={styles.billInfo}>
              <Text style={styles.billName}>{bill.name}</Text>
              <Text style={styles.billDue}>Due {bill.dueDate}{bill.autopay ? ' \\u00b7 Autopay' : ''}</Text>
            </View>
            <Text style={styles.billAmount}>{bill.amount}</Text>
          </TouchableOpacity>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Payment History</Text>
        {paid.map((bill) => (
          <View key={bill.id} style={[styles.billRow, styles.billPaid]}>
            <View style={styles.billIcon}>
              <Text style={styles.billEmoji}>{bill.icon}</Text>
            </View>
            <View style={styles.billInfo}>
              <Text style={styles.billName}>{bill.name}</Text>
              <Text style={styles.billDue}>Paid {bill.dueDate}</Text>
            </View>
            <View style={styles.paidBadge}>
              <Text style={styles.paidText}>Paid</Text>
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.addButton} accessibilityRole="button" accessibilityLabel="Schedule a payment">
          <Text style={styles.addButtonText}>+ Schedule Payment</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}', marginTop: Platform.OS === 'ios' ? 8 : 16 },
  subtitle: { fontSize: 15, color: '${t.textSecondary}', marginTop: 4, marginBottom: 20 },
  summaryCard: { backgroundColor: '${t.primary}', borderRadius: 16, padding: 24, marginBottom: 24 },
  summaryLabel: { fontSize: 14, color: '#FFFFFF', opacity: 0.8 },
  summaryAmount: { fontSize: 32, fontWeight: '700', color: '#FFFFFF', marginTop: 4 },
  summaryDetail: { fontSize: 13, color: '#FFFFFF', opacity: 0.7, marginTop: 8 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '${t.text}', marginBottom: 12 },
  billRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '${t.surface}', borderRadius: 12, padding: 16, marginBottom: 8 },
  billPaid: { opacity: 0.6 },
  billIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: '${t.background}', alignItems: 'center', justifyContent: 'center' },
  billEmoji: { fontSize: 20 },
  billInfo: { flex: 1, marginLeft: 12 },
  billName: { fontSize: 15, fontWeight: '600', color: '${t.text}' },
  billDue: { fontSize: 13, color: '${t.textSecondary}', marginTop: 2 },
  billAmount: { fontSize: 15, fontWeight: '600', color: '${t.text}' },
  paidBadge: { backgroundColor: '${t.success}20', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 4 },
  paidText: { fontSize: 12, fontWeight: '600', color: '${t.success}' },
  addButton: { backgroundColor: '${t.surface}', borderWidth: 1, borderColor: '${t.primary}', borderRadius: 12, paddingVertical: 14, alignItems: 'center', marginTop: 16 },
  addButtonText: { fontSize: 16, fontWeight: '600', color: '${t.primary}' },
});

export default ${name};
`;
  }

  // ── Stories / Reels Viewer Screen (Social) ──────────────────────────

  private generateStoriesViewerScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Full-screen stories/reels viewer with progress bars and user overlay"}
 * Generated by Mokkoi
 */
interface Story {
  id: string;
  user: string;
  initials: string;
  timeAgo: string;
  isOwn: boolean;
}

const STORIES: Story[] = [
  { id: '1', user: 'emma_designs', initials: 'ED', timeAgo: '2h ago', isOwn: false },
  { id: '2', user: 'travel_max', initials: 'TM', timeAgo: '4h ago', isOwn: false },
  { id: '3', user: 'foodie_anna', initials: 'FA', timeAgo: '6h ago', isOwn: false },
];

const STORY_COUNT = 4;
const { width: SCREEN_WIDTH } = Dimensions.get('window');

const ${name} = () => {
  const [currentStory, setCurrentStory] = useState(0);
  const [currentSegment, setCurrentSegment] = useState(1);
  const story = STORIES[currentStory];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <View style={styles.mediaPlaceholder}>
        <Text style={styles.mediaText}>Story Content</Text>
      </View>

      <SafeAreaView style={styles.overlay}>
        <View style={styles.progressBars}>
          {Array.from({ length: STORY_COUNT }).map((_, i) => (
            <View key={i} style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: i < currentSegment ? '100%' : i === currentSegment ? '50%' : '0%' }]} />
            </View>
          ))}
        </View>

        <View style={styles.userRow}>
          <View style={styles.userInfo}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{story.initials}</Text>
            </View>
            <View>
              <Text style={styles.userName}>{story.user}</Text>
              <Text style={styles.timeAgo}>{story.timeAgo}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.closeButton} accessibilityRole="button" accessibilityLabel="Close stories">
            <Text style={styles.closeIcon}>\\u2715</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tapZones}>
          <TouchableOpacity style={styles.tapLeft} onPress={() => setCurrentSegment(Math.max(0, currentSegment - 1))} accessibilityRole="button" accessibilityLabel="Previous story" />
          <TouchableOpacity style={styles.tapRight} onPress={() => setCurrentSegment(Math.min(STORY_COUNT - 1, currentSegment + 1))} accessibilityRole="button" accessibilityLabel="Next story" />
        </View>

        <View style={styles.bottomBar}>
          <View style={styles.replyInput}>
            <Text style={styles.replyPlaceholder}>Send a message...</Text>
          </View>
          <TouchableOpacity style={styles.likeButton} accessibilityRole="button" accessibilityLabel="Like story">
            <Text style={styles.likeIcon}>\\u2764</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.shareButton} accessibilityRole="button" accessibilityLabel="Share story">
            <Text style={styles.shareIcon}>\\u27A4</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  mediaPlaceholder: { ...StyleSheet.absoluteFillObject, backgroundColor: '${t.surface}', alignItems: 'center', justifyContent: 'center' },
  mediaText: { fontSize: 18, color: '${t.textSecondary}' },
  overlay: { flex: 1, justifyContent: 'space-between' },
  progressBars: { flexDirection: 'row', gap: 4, paddingHorizontal: 12, paddingTop: Platform.OS === 'ios' ? 8 : 16 },
  progressTrack: { flex: 1, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.3)', overflow: 'hidden' },
  progressFill: { height: 3, borderRadius: 2, backgroundColor: '#FFFFFF' },
  userRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginTop: 12 },
  userInfo: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '${t.primary}', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 13, fontWeight: '700', color: '#FFFFFF' },
  userName: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
  timeAgo: { fontSize: 12, color: 'rgba(255,255,255,0.6)' },
  closeButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  closeIcon: { fontSize: 20, color: '#FFFFFF' },
  tapZones: { flex: 1, flexDirection: 'row' },
  tapLeft: { flex: 1 },
  tapRight: { flex: 2 },
  bottomBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, gap: 12 },
  replyInput: { flex: 1, borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)', borderRadius: 24, paddingHorizontal: 16, paddingVertical: 10 },
  replyPlaceholder: { fontSize: 14, color: 'rgba(255,255,255,0.5)' },
  likeButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  likeIcon: { fontSize: 24, color: '#FFFFFF' },
  shareButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  shareIcon: { fontSize: 22, color: '#FFFFFF' },
});

export default ${name};
`;
  }

  // ── Create Post Screen (Social) ────────────────────────────────────

  private generateCreatePostScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Create a new post with text, media, tags, and location"}
 * Generated by Mokkoi
 */
const ${name} = () => {
  const [postText, setPostText] = useState('');
  const [selectedMedia, setSelectedMedia] = useState<string[]>([]);

  const mediaOptions = [
    { id: '1', icon: '\\uD83D\\uDCF7', label: 'Photo' },
    { id: '2', icon: '\\uD83C\\uDFA5', label: 'Video' },
    { id: '3', icon: '\\uD83D\\uDCCA', label: 'Poll' },
  ];

  const actionItems = [
    { icon: '\\uD83D\\uDC64', label: 'Tag People' },
    { icon: '\\uD83D\\uDCCD', label: 'Add Location' },
    { icon: '#\\uFE0F\\u20E3', label: 'Add Hashtags' },
    { icon: '\\uD83D\\uDD17', label: 'Add Link' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.cancelButton} accessibilityRole="button" accessibilityLabel="Cancel">
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle} accessibilityRole="header">New Post</Text>
        <TouchableOpacity style={[styles.postButton, !postText && styles.postButtonDisabled]} disabled={!postText} accessibilityRole="button" accessibilityLabel="Publish post">
          <Text style={styles.postButtonText}>Post</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.authorRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>JD</Text>
          </View>
          <View>
            <Text style={styles.authorName}>John Doe</Text>
            <TouchableOpacity style={styles.visibilityPicker} accessibilityRole="button" accessibilityLabel="Change post visibility">
              <Text style={styles.visibilityText}>\\uD83C\\uDF10 Public \\u25BE</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TextInput
          style={styles.postInput}
          placeholder="What's on your mind?"
          placeholderTextColor="${t.textSecondary}"
          value={postText}
          onChangeText={setPostText}
          multiline
          textAlignVertical="top"
          accessibilityLabel="Post text"
        />

        {selectedMedia.length === 0 && (
          <View style={styles.mediaSection}>
            <Text style={styles.mediaSectionTitle}>Add to your post</Text>
            <View style={styles.mediaOptions}>
              {mediaOptions.map((opt) => (
                <TouchableOpacity key={opt.id} style={styles.mediaOption} accessibilityRole="button" accessibilityLabel={opt.label}>
                  <Text style={styles.mediaEmoji}>{opt.icon}</Text>
                  <Text style={styles.mediaLabel}>{opt.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <View style={styles.actionsSection}>
          {actionItems.map((item, i) => (
            <TouchableOpacity key={i} style={styles.actionRow} accessibilityRole="button" accessibilityLabel={item.label}>
              <Text style={styles.actionIcon}>{item.icon}</Text>
              <Text style={styles.actionLabel}>{item.label}</Text>
              <Text style={styles.actionChevron}>\\u203A</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '${t.border}' },
  cancelButton: { padding: 8 },
  cancelText: { fontSize: 16, color: '${t.textSecondary}' },
  headerTitle: { fontSize: 17, fontWeight: '600', color: '${t.text}' },
  postButton: { backgroundColor: '${t.primary}', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 20 },
  postButtonDisabled: { opacity: 0.4 },
  postButtonText: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 40 },
  authorRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 16, marginBottom: 16 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '${t.primary}', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  authorName: { fontSize: 15, fontWeight: '600', color: '${t.text}' },
  visibilityPicker: { marginTop: 2 },
  visibilityText: { fontSize: 12, color: '${t.textSecondary}' },
  postInput: { fontSize: 18, color: '${t.text}', minHeight: 120, paddingVertical: 0, lineHeight: 26 },
  mediaSection: { marginTop: 20, marginBottom: 20 },
  mediaSectionTitle: { fontSize: 14, fontWeight: '600', color: '${t.textSecondary}', marginBottom: 12 },
  mediaOptions: { flexDirection: 'row', gap: 12 },
  mediaOption: { flex: 1, alignItems: 'center', backgroundColor: '${t.surface}', borderRadius: 12, padding: 16, gap: 8 },
  mediaEmoji: { fontSize: 28 },
  mediaLabel: { fontSize: 13, fontWeight: '500', color: '${t.text}' },
  actionsSection: { backgroundColor: '${t.surface}', borderRadius: 12, overflow: 'hidden' },
  actionRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '${t.border}' },
  actionIcon: { fontSize: 20, width: 32 },
  actionLabel: { flex: 1, fontSize: 15, color: '${t.text}' },
  actionChevron: { fontSize: 20, color: '${t.textSecondary}' },
});

export default ${name};
`;
  }

  // ── Messages List Screen (Social) ──────────────────────────────────

  private generateMessagesListScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Conversations list with avatars, last message, and timestamps"}
 * Generated by Mokkoi
 */
interface Conversation {
  id: string;
  name: string;
  initials: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
}

const CONVERSATIONS: Conversation[] = [
  { id: '1', name: 'Sarah Chen', initials: 'SC', lastMessage: 'Sounds great! See you at 7 \\uD83C\\uDF89', time: '2m', unread: 2, online: true },
  { id: '2', name: 'Design Team', initials: 'DT', lastMessage: 'Emma: Updated the mockups', time: '15m', unread: 5, online: false },
  { id: '3', name: 'Mike Johnson', initials: 'MJ', lastMessage: 'Thanks for the code review!', time: '1h', unread: 0, online: true },
  { id: '4', name: 'Alex Rivera', initials: 'AR', lastMessage: 'Can you check the PR?', time: '2h', unread: 1, online: false },
  { id: '5', name: 'Lisa Park', initials: 'LP', lastMessage: 'The meeting is rescheduled', time: '3h', unread: 0, online: false },
  { id: '6', name: 'Running Club', initials: 'RC', lastMessage: 'Dan: Who is joining Saturday?', time: '5h', unread: 0, online: false },
  { id: '7', name: 'Mom', initials: 'MO', lastMessage: 'Call me when you can \\u2764\\uFE0F', time: '1d', unread: 0, online: false },
  { id: '8', name: 'Jake Williams', initials: 'JW', lastMessage: 'You: Sent a photo', time: '2d', unread: 0, online: false },
];

const ${name} = () => {
  const renderConversation = ({ item }: { item: Conversation }) => (
    <TouchableOpacity style={styles.conversationRow} activeOpacity={0.7} accessibilityRole="button" accessibilityLabel={\\\`Chat with \\\${item.name}, \\\${item.unread ? \\\`\\\${item.unread} unread messages\\\` : 'no unread messages'}\\\`}>
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.initials}</Text>
        </View>
        {item.online && <View style={styles.onlineDot} />}
      </View>
      <View style={styles.conversationContent}>
        <View style={styles.conversationHeader}>
          <Text style={[styles.conversationName, item.unread > 0 && styles.unreadName]} numberOfLines={1}>{item.name}</Text>
          <Text style={[styles.conversationTime, item.unread > 0 && styles.unreadTime]}>{item.time}</Text>
        </View>
        <View style={styles.messageRow}>
          <Text style={[styles.lastMessage, item.unread > 0 && styles.unreadMessage]} numberOfLines={1}>{item.lastMessage}</Text>
          {item.unread > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadCount}>{item.unread}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <View style={styles.header}>
        <Text style={styles.screenTitle} accessibilityRole="header">Messages</Text>
        <TouchableOpacity style={styles.composeButton} accessibilityRole="button" accessibilityLabel="New message">
          <Text style={styles.composeIcon}>\\u270F\\uFE0F</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search conversations..."
          placeholderTextColor="${t.textSecondary}"
          accessibilityLabel="Search conversations"
        />
      </View>
      <FlatList
        data={CONVERSATIONS}
        renderItem={renderConversation}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: Platform.OS === 'ios' ? 8 : 16 },
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}' },
  composeButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: '${t.primary}', alignItems: 'center', justifyContent: 'center' },
  composeIcon: { fontSize: 18 },
  searchContainer: { paddingHorizontal: 20, paddingVertical: 12 },
  searchInput: { backgroundColor: '${t.surface}', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, color: '${t.text}' },
  listContent: { paddingHorizontal: 20, paddingBottom: 40 },
  conversationRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '${t.border}' },
  avatarContainer: { position: 'relative' },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: '${t.surface}', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 16, fontWeight: '600', color: '${t.primary}' },
  onlineDot: { position: 'absolute', bottom: 1, right: 1, width: 14, height: 14, borderRadius: 7, backgroundColor: '${t.success}', borderWidth: 2, borderColor: '${t.background}' },
  conversationContent: { flex: 1, marginLeft: 12 },
  conversationHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  conversationName: { fontSize: 16, fontWeight: '500', color: '${t.text}', flex: 1 },
  unreadName: { fontWeight: '700' },
  conversationTime: { fontSize: 13, color: '${t.textSecondary}', marginLeft: 8 },
  unreadTime: { color: '${t.primary}' },
  messageRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  lastMessage: { fontSize: 14, color: '${t.textSecondary}', flex: 1 },
  unreadMessage: { color: '${t.text}' },
  unreadBadge: { backgroundColor: '${t.primary}', borderRadius: 10, minWidth: 20, height: 20, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6, marginLeft: 8 },
  unreadCount: { fontSize: 11, fontWeight: '700', color: '#FFFFFF' },
});

export default ${name};
`;
  }

  // ── Order History Screen (E-commerce) ───────────────────────────────

  private generateOrderHistoryScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Order history with status tracking, items, and delivery info"}
 * Generated by Mokkoi
 */
interface Order {
  id: string;
  orderNumber: string;
  date: string;
  total: string;
  itemCount: number;
  status: 'delivered' | 'shipped' | 'processing' | 'cancelled';
  items: string[];
  trackingAvailable: boolean;
}

const ORDERS: Order[] = [
  { id: '1', orderNumber: '#ORD-4821', date: 'Mar 12, 2026', total: '\\$129.97', itemCount: 3, status: 'shipped', items: ['Wireless Headphones', 'USB-C Cable', 'Phone Case'], trackingAvailable: true },
  { id: '2', orderNumber: '#ORD-4798', date: 'Mar 5, 2026', total: '\\$249.99', itemCount: 1, status: 'delivered', items: ['Smart Watch'], trackingAvailable: false },
  { id: '3', orderNumber: '#ORD-4756', date: 'Feb 28, 2026', total: '\\$84.98', itemCount: 2, status: 'delivered', items: ['Running Shoes', 'Water Bottle'], trackingAvailable: false },
  { id: '4', orderNumber: '#ORD-4702', date: 'Feb 15, 2026', total: '\\$59.99', itemCount: 1, status: 'cancelled', items: ['Backpack'], trackingAvailable: false },
  { id: '5', orderNumber: '#ORD-4651', date: 'Feb 1, 2026', total: '\\$34.99', itemCount: 1, status: 'delivered', items: ['Sunglasses'], trackingAvailable: false },
];

const STATUS_CONFIG = {
  delivered: { label: 'Delivered', color: '${t.success}' },
  shipped: { label: 'Shipped', color: '${t.primary}' },
  processing: { label: 'Processing', color: '${t.accent}' },
  cancelled: { label: 'Cancelled', color: '${t.error}' },
};

const ${name} = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.screenTitle} accessibilityRole="header">My Orders</Text>
        <Text style={styles.subtitle}>{ORDERS.length} orders</Text>

        {ORDERS.map((order) => {
          const statusInfo = STATUS_CONFIG[order.status];
          return (
            <TouchableOpacity key={order.id} style={styles.orderCard} activeOpacity={0.7} accessibilityRole="button" accessibilityLabel={\\\`Order \\\${order.orderNumber}, \\\${statusInfo.label}, \\\${order.total}\\\`}>
              <View style={styles.orderHeader}>
                <Text style={styles.orderNumber}>{order.orderNumber}</Text>
                <View style={[styles.statusBadge, { backgroundColor: statusInfo.color + '1A' }]}>
                  <Text style={[styles.statusText, { color: statusInfo.color }]}>{statusInfo.label}</Text>
                </View>
              </View>
              <Text style={styles.orderDate}>{order.date}</Text>
              <View style={styles.orderItems}>
                {order.items.map((item, i) => (
                  <View key={i} style={styles.itemRow}>
                    <View style={styles.itemDot} />
                    <Text style={styles.itemText}>{item}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.orderFooter}>
                <Text style={styles.orderTotal}>{order.total} \\u00b7 {order.itemCount} item{order.itemCount > 1 ? 's' : ''}</Text>
                {order.trackingAvailable && (
                  <TouchableOpacity style={styles.trackButton} accessibilityRole="button" accessibilityLabel="Track order">
                    <Text style={styles.trackButtonText}>Track</Text>
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}', marginTop: Platform.OS === 'ios' ? 8 : 16 },
  subtitle: { fontSize: 15, color: '${t.textSecondary}', marginTop: 4, marginBottom: 20 },
  orderCard: { backgroundColor: '${t.surface}', borderRadius: 16, padding: 16, marginBottom: 12 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  orderNumber: { fontSize: 16, fontWeight: '700', color: '${t.text}' },
  statusBadge: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  statusText: { fontSize: 12, fontWeight: '600' },
  orderDate: { fontSize: 13, color: '${t.textSecondary}', marginBottom: 12 },
  orderItems: { gap: 6, marginBottom: 12 },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  itemDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '${t.border}' },
  itemText: { fontSize: 14, color: '${t.text}' },
  orderFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: '${t.border}', paddingTop: 12 },
  orderTotal: { fontSize: 14, fontWeight: '600', color: '${t.textSecondary}' },
  trackButton: { backgroundColor: '${t.primary}', borderRadius: 8, paddingVertical: 6, paddingHorizontal: 16 },
  trackButtonText: { fontSize: 13, fontWeight: '600', color: '#FFFFFF' },
});

export default ${name};
`;
  }

  // ── Wishlist Screen (E-commerce) ───────────────────────────────────

  private generateWishlistScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Wishlist with saved items grid, remove and add-to-cart actions"}
 * Generated by Mokkoi
 */
interface WishlistItem {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  rating: number;
  inStock: boolean;
  image: string;
}

const ITEMS: WishlistItem[] = [
  { id: '1', name: 'Wireless Headphones', price: '\\$79.99', rating: 4.8, inStock: true, image: '\\uD83C\\uDFA7' },
  { id: '2', name: 'Smart Watch', price: '\\$199.99', originalPrice: '\\$249.99', rating: 4.7, inStock: true, image: '\\u231A' },
  { id: '3', name: 'Running Shoes', price: '\\$129.00', rating: 4.6, inStock: true, image: '\\uD83D\\uDC5F' },
  { id: '4', name: 'Backpack', price: '\\$59.99', rating: 4.5, inStock: false, image: '\\uD83C\\uDF92' },
  { id: '5', name: 'Sunglasses', price: '\\$34.99', originalPrice: '\\$69.99', rating: 4.3, inStock: true, image: '\\uD83D\\uDD76' },
  { id: '6', name: 'Desk Lamp', price: '\\$44.99', rating: 4.4, inStock: true, image: '\\uD83D\\uDCA1' },
];

const ${name} = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.screenTitle} accessibilityRole="header">Wishlist</Text>
        <Text style={styles.subtitle}>{ITEMS.length} saved items</Text>

        <View style={styles.grid}>
          {ITEMS.map((item) => (
            <View key={item.id} style={styles.itemCard}>
              <TouchableOpacity style={styles.removeButton} accessibilityRole="button" accessibilityLabel={\\\`Remove \\\${item.name} from wishlist\\\`}>
                <Text style={styles.removeIcon}>\\u2715</Text>
              </TouchableOpacity>
              <View style={styles.imagePlaceholder}>
                <Text style={styles.imageEmoji}>{item.image}</Text>
              </View>
              <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
              <View style={styles.priceRow}>
                <Text style={styles.itemPrice}>{item.price}</Text>
                {item.originalPrice && <Text style={styles.originalPrice}>{item.originalPrice}</Text>}
              </View>
              <View style={styles.ratingRow}>
                <Text style={styles.star}>\\u2605</Text>
                <Text style={styles.ratingText}>{item.rating}</Text>
              </View>
              <TouchableOpacity
                style={[styles.addToCartButton, !item.inStock && styles.outOfStock]}
                disabled={!item.inStock}
                accessibilityRole="button"
                accessibilityLabel={item.inStock ? \\\`Add \\\${item.name} to cart\\\` : \\\`\\\${item.name} is out of stock\\\`}
              >
                <Text style={styles.addToCartText}>{item.inStock ? 'Add to Cart' : 'Out of Stock'}</Text>
              </TouchableOpacity>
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
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}', marginTop: Platform.OS === 'ios' ? 8 : 16 },
  subtitle: { fontSize: 15, color: '${t.textSecondary}', marginTop: 4, marginBottom: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  itemCard: { width: '47%', flexGrow: 1, backgroundColor: '${t.surface}', borderRadius: 16, padding: 12, position: 'relative' },
  removeButton: { position: 'absolute', top: 8, right: 8, width: 28, height: 28, borderRadius: 14, backgroundColor: '${t.background}', alignItems: 'center', justifyContent: 'center', zIndex: 1 },
  removeIcon: { fontSize: 12, color: '${t.textSecondary}' },
  imagePlaceholder: { height: 100, borderRadius: 12, backgroundColor: '${t.background}', alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  imageEmoji: { fontSize: 36 },
  itemName: { fontSize: 14, fontWeight: '600', color: '${t.text}', marginBottom: 4 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  itemPrice: { fontSize: 16, fontWeight: '700', color: '${t.text}' },
  originalPrice: { fontSize: 13, color: '${t.textSecondary}', textDecorationLine: 'line-through' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 8 },
  star: { fontSize: 12, color: '#F59E0B' },
  ratingText: { fontSize: 12, color: '${t.textSecondary}' },
  addToCartButton: { backgroundColor: '${t.primary}', borderRadius: 8, paddingVertical: 8, alignItems: 'center' },
  outOfStock: { backgroundColor: '${t.border}' },
  addToCartText: { fontSize: 13, fontWeight: '600', color: '#FFFFFF' },
});

export default ${name};
`;
  }

  // ── Reviews Screen (E-commerce) ────────────────────────────────────

  private generateReviewsScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Product reviews with rating summary, review cards, and write review"}
 * Generated by Mokkoi
 */
interface Review {
  id: string;
  author: string;
  initials: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  helpful: number;
}

const REVIEWS: Review[] = [
  { id: '1', author: 'Sarah M.', initials: 'SM', rating: 5, date: 'Mar 10, 2026', title: 'Excellent quality!', body: 'Exceeded my expectations. The build quality is fantastic and it works exactly as described. Would definitely recommend to anyone.', helpful: 24 },
  { id: '2', author: 'Mike R.', initials: 'MR', rating: 4, date: 'Mar 5, 2026', title: 'Great value', body: 'Very good product for the price. Minor issue with the packaging but the product itself is solid.', helpful: 12 },
  { id: '3', author: 'Emma L.', initials: 'EL', rating: 5, date: 'Feb 28, 2026', title: 'Love it!', body: 'This is exactly what I was looking for. Fast shipping too!', helpful: 8 },
  { id: '4', author: 'Alex K.', initials: 'AK', rating: 3, date: 'Feb 20, 2026', title: 'Decent but could improve', body: 'The product is okay but the battery life could be better. Otherwise it does what it says.', helpful: 5 },
  { id: '5', author: 'Lisa P.', initials: 'LP', rating: 5, date: 'Feb 15, 2026', title: 'Perfect gift', body: 'Bought this as a gift and they absolutely loved it. Great quality and presentation.', helpful: 18 },
];

const RATING_DIST = [
  { stars: 5, count: 128, percent: 65 },
  { stars: 4, count: 42, percent: 21 },
  { stars: 3, count: 18, percent: 9 },
  { stars: 2, count: 6, percent: 3 },
  { stars: 1, count: 3, percent: 2 },
];

const ${name} = () => {
  const avgRating = 4.5;
  const totalReviews = 197;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.screenTitle} accessibilityRole="header">Reviews</Text>

        <View style={styles.summaryCard}>
          <View style={styles.summaryLeft}>
            <Text style={styles.avgRating}>{avgRating}</Text>
            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Text key={star} style={[styles.star, star <= Math.round(avgRating) && styles.starActive]}>\\u2605</Text>
              ))}
            </View>
            <Text style={styles.totalReviews}>{totalReviews} reviews</Text>
          </View>
          <View style={styles.summaryRight}>
            {RATING_DIST.map((dist) => (
              <View key={dist.stars} style={styles.distRow}>
                <Text style={styles.distLabel}>{dist.stars}</Text>
                <View style={styles.distBarBg}>
                  <View style={[styles.distBarFill, { width: \\\`\\\${dist.percent}%\\\` }]} />
                </View>
                <Text style={styles.distCount}>{dist.count}</Text>
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.writeButton} accessibilityRole="button" accessibilityLabel="Write a review">
          <Text style={styles.writeButtonText}>\\u270F\\uFE0F Write a Review</Text>
        </TouchableOpacity>

        {REVIEWS.map((review) => (
          <View key={review.id} style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <View style={styles.reviewAuthor}>
                <View style={styles.authorAvatar}>
                  <Text style={styles.authorInitials}>{review.initials}</Text>
                </View>
                <View>
                  <Text style={styles.authorName}>{review.author}</Text>
                  <Text style={styles.reviewDate}>{review.date}</Text>
                </View>
              </View>
              <View style={styles.reviewStars}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Text key={star} style={[styles.reviewStar, star <= review.rating && styles.starActive]}>\\u2605</Text>
                ))}
              </View>
            </View>
            <Text style={styles.reviewTitle}>{review.title}</Text>
            <Text style={styles.reviewBody}>{review.body}</Text>
            <TouchableOpacity style={styles.helpfulButton} accessibilityRole="button" accessibilityLabel={\\\`Mark as helpful, \\\${review.helpful} found helpful\\\`}>
              <Text style={styles.helpfulText}>\\uD83D\\uDC4D Helpful ({review.helpful})</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}', marginTop: Platform.OS === 'ios' ? 8 : 16, marginBottom: 20 },
  summaryCard: { flexDirection: 'row', backgroundColor: '${t.surface}', borderRadius: 16, padding: 20, marginBottom: 16 },
  summaryLeft: { alignItems: 'center', paddingRight: 20, borderRightWidth: 1, borderRightColor: '${t.border}' },
  avgRating: { fontSize: 48, fontWeight: '700', color: '${t.text}' },
  starsRow: { flexDirection: 'row', gap: 2, marginVertical: 4 },
  star: { fontSize: 16, color: '${t.border}' },
  starActive: { color: '#F59E0B' },
  totalReviews: { fontSize: 13, color: '${t.textSecondary}' },
  summaryRight: { flex: 1, justifyContent: 'center', paddingLeft: 20, gap: 4 },
  distRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  distLabel: { fontSize: 12, color: '${t.textSecondary}', width: 12, textAlign: 'center' },
  distBarBg: { flex: 1, height: 6, borderRadius: 3, backgroundColor: '${t.border}', overflow: 'hidden' },
  distBarFill: { height: 6, borderRadius: 3, backgroundColor: '#F59E0B' },
  distCount: { fontSize: 11, color: '${t.textSecondary}', width: 28, textAlign: 'right' },
  writeButton: { backgroundColor: '${t.surface}', borderWidth: 1, borderColor: '${t.primary}', borderRadius: 12, paddingVertical: 14, alignItems: 'center', marginBottom: 20 },
  writeButtonText: { fontSize: 15, fontWeight: '600', color: '${t.primary}' },
  reviewCard: { backgroundColor: '${t.surface}', borderRadius: 12, padding: 16, marginBottom: 12 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  reviewAuthor: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  authorAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '${t.background}', alignItems: 'center', justifyContent: 'center' },
  authorInitials: { fontSize: 13, fontWeight: '600', color: '${t.primary}' },
  authorName: { fontSize: 14, fontWeight: '600', color: '${t.text}' },
  reviewDate: { fontSize: 12, color: '${t.textSecondary}' },
  reviewStars: { flexDirection: 'row', gap: 1 },
  reviewStar: { fontSize: 12, color: '${t.border}' },
  reviewTitle: { fontSize: 15, fontWeight: '600', color: '${t.text}', marginBottom: 6 },
  reviewBody: { fontSize: 14, color: '${t.textSecondary}', lineHeight: 20, marginBottom: 12 },
  helpfulButton: { alignSelf: 'flex-start', paddingVertical: 6, paddingHorizontal: 12, backgroundColor: '${t.background}', borderRadius: 8 },
  helpfulText: { fontSize: 13, color: '${t.textSecondary}' },
});

export default ${name};
`;
  }

  // ── Medication Tracker Screen (Health) ──────────────────────────────

  private generateMedicationTrackerScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Medication tracker with schedule, adherence streak, and reminders"}
 * Generated by Mokkoi
 */
interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  time: string;
  taken: boolean;
  icon: string;
}

const MEDICATIONS: Medication[] = [
  { id: '1', name: 'Vitamin D', dosage: '1000 IU', frequency: 'Daily', time: '8:00 AM', taken: true, icon: '\\u2600\\uFE0F' },
  { id: '2', name: 'Omega-3', dosage: '1000mg', frequency: 'Daily', time: '8:00 AM', taken: true, icon: '\\uD83D\\uDC1F' },
  { id: '3', name: 'Multivitamin', dosage: '1 tablet', frequency: 'Daily', time: '12:00 PM', taken: false, icon: '\\uD83D\\uDC8A' },
  { id: '4', name: 'Magnesium', dosage: '400mg', frequency: 'Daily', time: '9:00 PM', taken: false, icon: '\\uD83C\\uDF19' },
  { id: '5', name: 'Probiotic', dosage: '1 capsule', frequency: 'Daily', time: '8:00 AM', taken: true, icon: '\\uD83E\\uDDA0' },
];

const WEEK_ADHERENCE = [
  { day: 'Mon', taken: 4, total: 4 },
  { day: 'Tue', taken: 4, total: 4 },
  { day: 'Wed', taken: 3, total: 4 },
  { day: 'Thu', taken: 4, total: 4 },
  { day: 'Fri', taken: 4, total: 4 },
  { day: 'Sat', taken: 2, total: 4 },
  { day: 'Sun', taken: 3, total: 5 },
];

const ${name} = () => {
  const takenToday = MEDICATIONS.filter(m => m.taken).length;
  const streak = 12;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.screenTitle} accessibilityRole="header">Medications</Text>

        <View style={styles.streakCard}>
          <View style={styles.streakInfo}>
            <Text style={styles.streakNumber}>{streak}</Text>
            <Text style={styles.streakLabel}>day streak \\uD83D\\uDD25</Text>
          </View>
          <View style={styles.todayProgress}>
            <Text style={styles.todayText}>{takenToday}/{MEDICATIONS.length} taken today</Text>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: \\\`\\\${(takenToday / MEDICATIONS.length) * 100}%\\\` }]} />
            </View>
          </View>
        </View>

        <View style={styles.weekCard}>
          <Text style={styles.sectionTitle}>This Week</Text>
          <View style={styles.weekRow}>
            {WEEK_ADHERENCE.map((day, i) => (
              <View key={i} style={styles.dayCol} accessibilityLabel={\\\`\\\${day.day}: \\\${day.taken} of \\\${day.total} taken\\\`}>
                <View style={[styles.dayDot, day.taken === day.total ? styles.dayComplete : day.taken > 0 ? styles.dayPartial : styles.dayMissed]} />
                <Text style={styles.dayLabel}>{day.day}</Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={styles.sectionTitle}>Today's Schedule</Text>
        {MEDICATIONS.map((med) => (
          <TouchableOpacity key={med.id} style={[styles.medCard, med.taken && styles.medTaken]} activeOpacity={0.7} accessibilityRole="button" accessibilityLabel={\\\`\\\${med.name}, \\\${med.dosage}, \\\${med.taken ? 'taken' : 'not taken'}\\\`}>
            <Text style={styles.medIcon}>{med.icon}</Text>
            <View style={styles.medInfo}>
              <Text style={[styles.medName, med.taken && styles.medNameTaken]}>{med.name}</Text>
              <Text style={styles.medDosage}>{med.dosage} \\u00b7 {med.time}</Text>
            </View>
            <View style={[styles.checkCircle, med.taken && styles.checkCircleDone]}>
              {med.taken && <Text style={styles.checkMark}>\\u2713</Text>}
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.addButton} accessibilityRole="button" accessibilityLabel="Add medication">
          <Text style={styles.addButtonText}>+ Add Medication</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}', marginTop: Platform.OS === 'ios' ? 8 : 16, marginBottom: 20 },
  streakCard: { backgroundColor: '${t.surface}', borderRadius: 16, padding: 20, marginBottom: 16 },
  streakInfo: { flexDirection: 'row', alignItems: 'baseline', gap: 6, marginBottom: 16 },
  streakNumber: { fontSize: 36, fontWeight: '700', color: '${t.primary}' },
  streakLabel: { fontSize: 16, color: '${t.text}' },
  todayProgress: { gap: 8 },
  todayText: { fontSize: 14, color: '${t.textSecondary}' },
  progressBarBg: { height: 8, borderRadius: 4, backgroundColor: '${t.border}' },
  progressBarFill: { height: 8, borderRadius: 4, backgroundColor: '${t.success}' },
  weekCard: { backgroundColor: '${t.surface}', borderRadius: 16, padding: 20, marginBottom: 20 },
  weekRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 12 },
  dayCol: { alignItems: 'center', gap: 8 },
  dayDot: { width: 28, height: 28, borderRadius: 14 },
  dayComplete: { backgroundColor: '${t.success}' },
  dayPartial: { backgroundColor: '${t.accent}' },
  dayMissed: { backgroundColor: '${t.border}' },
  dayLabel: { fontSize: 11, color: '${t.textSecondary}' },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '${t.text}', marginBottom: 12 },
  medCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '${t.surface}', borderRadius: 12, padding: 16, marginBottom: 8 },
  medTaken: { opacity: 0.6 },
  medIcon: { fontSize: 24, width: 40 },
  medInfo: { flex: 1 },
  medName: { fontSize: 16, fontWeight: '600', color: '${t.text}' },
  medNameTaken: { textDecorationLine: 'line-through' },
  medDosage: { fontSize: 13, color: '${t.textSecondary}', marginTop: 2 },
  checkCircle: { width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: '${t.border}', alignItems: 'center', justifyContent: 'center' },
  checkCircleDone: { backgroundColor: '${t.success}', borderColor: '${t.success}' },
  checkMark: { fontSize: 14, color: '#FFFFFF', fontWeight: '700' },
  addButton: { backgroundColor: '${t.primary}', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
  addButtonText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});

export default ${name};
`;
  }

  // ── Mood Tracker Screen (Health) ───────────────────────────────────

  private generateMoodTrackerScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Mood tracker with mood selector, journal entry, and mood history"}
 * Generated by Mokkoi
 */
interface MoodOption {
  emoji: string;
  label: string;
  color: string;
}

interface MoodEntry {
  id: string;
  mood: string;
  label: string;
  note: string;
  date: string;
  time: string;
}

const MOOD_OPTIONS: MoodOption[] = [
  { emoji: '\\uD83D\\uDE04', label: 'Great', color: '${t.success}' },
  { emoji: '\\uD83D\\uDE42', label: 'Good', color: '${t.accent}' },
  { emoji: '\\uD83D\\uDE10', label: 'Okay', color: '${t.textSecondary}' },
  { emoji: '\\uD83D\\uDE1F', label: 'Low', color: '#F59E0B' },
  { emoji: '\\uD83D\\uDE22', label: 'Bad', color: '${t.error}' },
];

const MOOD_HISTORY: MoodEntry[] = [
  { id: '1', mood: '\\uD83D\\uDE04', label: 'Great', note: 'Had a productive day at work', date: 'Today', time: '9:30 AM' },
  { id: '2', mood: '\\uD83D\\uDE42', label: 'Good', note: 'Nice evening walk', date: 'Yesterday', time: '7:00 PM' },
  { id: '3', mood: '\\uD83D\\uDE10', label: 'Okay', note: 'Feeling a bit tired', date: 'Yesterday', time: '2:00 PM' },
  { id: '4', mood: '\\uD83D\\uDE04', label: 'Great', note: 'Great workout session!', date: 'Mar 13', time: '10:00 AM' },
  { id: '5', mood: '\\uD83D\\uDE1F', label: 'Low', note: 'Stressful meeting', date: 'Mar 12', time: '4:00 PM' },
  { id: '6', mood: '\\uD83D\\uDE42', label: 'Good', note: 'Caught up with a friend', date: 'Mar 12', time: '12:00 PM' },
];

const ${name} = () => {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [journalText, setJournalText] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.screenTitle} accessibilityRole="header">How are you feeling?</Text>
        <Text style={styles.subtitle}>Track your mood daily</Text>

        <View style={styles.moodSelector}>
          {MOOD_OPTIONS.map((mood, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.moodOption, selectedMood === i && { backgroundColor: mood.color + '1A', borderColor: mood.color }]}
              onPress={() => setSelectedMood(i)}
              accessibilityRole="button"
              accessibilityLabel={mood.label}
              accessibilityState={{ selected: selectedMood === i }}
            >
              <Text style={styles.moodEmoji}>{mood.emoji}</Text>
              <Text style={[styles.moodLabel, selectedMood === i && { color: mood.color }]}>{mood.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.journalSection}>
          <Text style={styles.journalLabel}>What's on your mind?</Text>
          <TextInput
            style={styles.journalInput}
            placeholder="Write about your day..."
            placeholderTextColor="${t.textSecondary}"
            value={journalText}
            onChangeText={setJournalText}
            multiline
            textAlignVertical="top"
            accessibilityLabel="Journal entry"
          />
          <TouchableOpacity style={[styles.saveButton, (!selectedMood && selectedMood !== 0) && styles.saveButtonDisabled]} disabled={!selectedMood && selectedMood !== 0} accessibilityRole="button" accessibilityLabel="Save mood entry">
            <Text style={styles.saveButtonText}>Save Entry</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.chartCard}>
          <Text style={styles.sectionTitle}>Mood Trend</Text>
          <View style={styles.chartPlaceholder} accessibilityLabel="Mood trend chart showing 7-day history">
            <Text style={styles.chartText}>Mood History Chart</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Recent Entries</Text>
        {MOOD_HISTORY.map((entry) => (
          <View key={entry.id} style={styles.entryCard}>
            <Text style={styles.entryMood}>{entry.mood}</Text>
            <View style={styles.entryContent}>
              <View style={styles.entryHeader}>
                <Text style={styles.entryLabel}>{entry.label}</Text>
                <Text style={styles.entryTime}>{entry.date} \\u00b7 {entry.time}</Text>
              </View>
              <Text style={styles.entryNote} numberOfLines={2}>{entry.note}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  screenTitle: { fontSize: 28, fontWeight: '700', color: '${t.text}', marginTop: Platform.OS === 'ios' ? 8 : 16 },
  subtitle: { fontSize: 15, color: '${t.textSecondary}', marginTop: 4, marginBottom: 24 },
  moodSelector: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  moodOption: { alignItems: 'center', padding: 12, borderRadius: 16, borderWidth: 2, borderColor: 'transparent', flex: 1, marginHorizontal: 2 },
  moodEmoji: { fontSize: 32, marginBottom: 4 },
  moodLabel: { fontSize: 12, fontWeight: '500', color: '${t.textSecondary}' },
  journalSection: { backgroundColor: '${t.surface}', borderRadius: 16, padding: 16, marginBottom: 20 },
  journalLabel: { fontSize: 15, fontWeight: '600', color: '${t.text}', marginBottom: 8 },
  journalInput: { fontSize: 15, color: '${t.text}', minHeight: 80, paddingVertical: 0, marginBottom: 12, lineHeight: 22 },
  saveButton: { backgroundColor: '${t.primary}', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  saveButtonDisabled: { opacity: 0.4 },
  saveButtonText: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
  chartCard: { backgroundColor: '${t.surface}', borderRadius: 16, padding: 20, marginBottom: 20 },
  chartPlaceholder: { height: 120, borderRadius: 12, backgroundColor: '${t.background}', alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  chartText: { fontSize: 14, color: '${t.textSecondary}' },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '${t.text}', marginBottom: 12 },
  entryCard: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '${t.surface}', borderRadius: 12, padding: 14, marginBottom: 8, gap: 12 },
  entryMood: { fontSize: 28 },
  entryContent: { flex: 1 },
  entryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  entryLabel: { fontSize: 15, fontWeight: '600', color: '${t.text}' },
  entryTime: { fontSize: 12, color: '${t.textSecondary}' },
  entryNote: { fontSize: 14, color: '${t.textSecondary}', lineHeight: 20 },
});

export default ${name};
`;
  }

  // ── Sleep Tracker Screen (Health) ──────────────────────────────────

  private generateSleepTrackerScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Sleep tracker with duration, quality score, and weekly chart"}
 * Generated by Mokkoi
 */
interface SleepNight {
  day: string;
  hours: number;
  quality: number;
  bedtime: string;
  wakeup: string;
}

const SLEEP_DATA: SleepNight[] = [
  { day: 'Mon', hours: 7.5, quality: 85, bedtime: '10:30 PM', wakeup: '6:00 AM' },
  { day: 'Tue', hours: 6.8, quality: 72, bedtime: '11:15 PM', wakeup: '6:00 AM' },
  { day: 'Wed', hours: 8.0, quality: 92, bedtime: '10:00 PM', wakeup: '6:00 AM' },
  { day: 'Thu', hours: 7.2, quality: 80, bedtime: '10:45 PM', wakeup: '6:00 AM' },
  { day: 'Fri', hours: 6.5, quality: 68, bedtime: '11:30 PM', wakeup: '6:00 AM' },
  { day: 'Sat', hours: 8.5, quality: 95, bedtime: '11:00 PM', wakeup: '7:30 AM' },
  { day: 'Sun', hours: 7.8, quality: 88, bedtime: '10:15 PM', wakeup: '6:00 AM' },
];

const ${name} = () => {
  const lastNight = SLEEP_DATA[SLEEP_DATA.length - 1];
  const avgHours = SLEEP_DATA.reduce((sum, n) => sum + n.hours, 0) / SLEEP_DATA.length;
  const avgQuality = Math.round(SLEEP_DATA.reduce((sum, n) => sum + n.quality, 0) / SLEEP_DATA.length);

  const getQualityColor = (quality: number) => {
    if (quality >= 80) return '${t.success}';
    if (quality >= 60) return '#F59E0B';
    return '${t.error}';
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.screenTitle} accessibilityRole="header">Sleep</Text>
        <Text style={styles.subtitle}>Last night's summary</Text>

        <View style={styles.mainCard}>
          <View style={styles.sleepDuration}>
            <Text style={styles.durationValue}>{lastNight.hours}h</Text>
            <Text style={styles.durationLabel}>Sleep Duration</Text>
          </View>
          <View style={styles.sleepDetails}>
            <View style={styles.detailRow}>
              <Text style={styles.detailIcon}>\\uD83C\\uDF19</Text>
              <Text style={styles.detailLabel}>Bedtime</Text>
              <Text style={styles.detailValue}>{lastNight.bedtime}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailIcon}>\\u2600\\uFE0F</Text>
              <Text style={styles.detailLabel}>Wake up</Text>
              <Text style={styles.detailValue}>{lastNight.wakeup}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailIcon}>\\u2B50</Text>
              <Text style={styles.detailLabel}>Quality</Text>
              <Text style={[styles.detailValue, { color: getQualityColor(lastNight.quality) }]}>{lastNight.quality}%</Text>
            </View>
          </View>
        </View>

        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.sectionTitle}>Weekly Sleep</Text>
            <Text style={styles.avgText}>Avg: {avgHours.toFixed(1)}h</Text>
          </View>
          <View style={styles.chartBars} accessibilityLabel={\\\`Weekly sleep chart, average \\\${avgHours.toFixed(1)} hours\\\`}>
            {SLEEP_DATA.map((night, i) => (
              <View key={i} style={styles.barCol}>
                <View style={[styles.bar, { height: Math.max(8, (night.hours / 10) * 100), backgroundColor: getQualityColor(night.quality) }]} />
                <Text style={styles.barHours}>{night.hours}h</Text>
                <Text style={styles.barDay}>{night.day}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{avgHours.toFixed(1)}h</Text>
            <Text style={styles.statLabel}>Avg Duration</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: getQualityColor(avgQuality) }]}>{avgQuality}%</Text>
            <Text style={styles.statLabel}>Avg Quality</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>10:30</Text>
            <Text style={styles.statLabel}>Avg Bedtime</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.logButton} accessibilityRole="button" accessibilityLabel="Log last night's sleep">
          <Text style={styles.logButtonText}>Log Sleep</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}', marginTop: Platform.OS === 'ios' ? 8 : 16 },
  subtitle: { fontSize: 15, color: '${t.textSecondary}', marginTop: 4, marginBottom: 20 },
  mainCard: { backgroundColor: '${t.surface}', borderRadius: 16, padding: 24, marginBottom: 16 },
  sleepDuration: { alignItems: 'center', marginBottom: 20 },
  durationValue: { fontSize: 48, fontWeight: '700', color: '${t.primary}' },
  durationLabel: { fontSize: 14, color: '${t.textSecondary}', marginTop: 4 },
  sleepDetails: { gap: 12 },
  detailRow: { flexDirection: 'row', alignItems: 'center' },
  detailIcon: { fontSize: 18, width: 32 },
  detailLabel: { flex: 1, fontSize: 14, color: '${t.textSecondary}' },
  detailValue: { fontSize: 15, fontWeight: '600', color: '${t.text}' },
  chartCard: { backgroundColor: '${t.surface}', borderRadius: 16, padding: 20, marginBottom: 16 },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  avgText: { fontSize: 13, color: '${t.textSecondary}' },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '${t.text}' },
  chartBars: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 120 },
  barCol: { alignItems: 'center', flex: 1 },
  bar: { width: 24, borderRadius: 4, marginBottom: 6 },
  barHours: { fontSize: 10, color: '${t.textSecondary}', marginBottom: 4 },
  barDay: { fontSize: 11, color: '${t.textSecondary}' },
  statsRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  statCard: { flex: 1, backgroundColor: '${t.surface}', borderRadius: 12, padding: 16, alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '700', color: '${t.text}' },
  statLabel: { fontSize: 11, color: '${t.textSecondary}', marginTop: 4, textAlign: 'center' },
  logButton: { backgroundColor: '${t.primary}', borderRadius: 12, paddingVertical: 16, alignItems: 'center' },
  logButtonText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});

export default ${name};
`;
  }

  // ── QR Scanner Screen (Utility) ─────────────────────────────────────

  private generateQrScannerScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  FlatList,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "QR/barcode scanner with camera viewfinder, scan overlay, and history"}
 * Generated by Mokkoi
 */
interface ScanResult {
  id: string;
  type: string;
  content: string;
  time: string;
  icon: string;
}

const SCAN_HISTORY: ScanResult[] = [
  { id: '1', type: 'URL', content: 'example.com/promo', time: '2 min ago', icon: '\\uD83C\\uDF10' },
  { id: '2', type: 'Wi-Fi', content: 'CoffeeShop_5G', time: '1 hour ago', icon: '\\uD83D\\uDCF6' },
  { id: '3', type: 'Contact', content: 'Jane Smith', time: 'Yesterday', icon: '\\uD83D\\uDC64' },
  { id: '4', type: 'Product', content: 'SKU-482910', time: 'Yesterday', icon: '\\uD83D\\uDCE6' },
];

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const VIEWFINDER_SIZE = SCREEN_WIDTH * 0.7;

const ${name} = () => {
  const [flashOn, setFlashOn] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <View style={styles.cameraPlaceholder}>
        <Text style={styles.cameraText}>Camera Preview</Text>
      </View>

      <SafeAreaView style={styles.overlay}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.topButton} accessibilityRole="button" accessibilityLabel="Go back">
            <Text style={styles.topButtonIcon}>\\u2190</Text>
          </TouchableOpacity>
          <Text style={styles.title} accessibilityRole="header">Scan QR Code</Text>
          <TouchableOpacity style={styles.topButton} onPress={() => setFlashOn(!flashOn)} accessibilityRole="button" accessibilityLabel={flashOn ? 'Turn off flash' : 'Turn on flash'}>
            <Text style={styles.topButtonIcon}>{flashOn ? '\\u26A1' : '\\uD83D\\uDD26'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.viewfinderArea}>
          <View style={styles.viewfinder}>
            <View style={[styles.corner, styles.cornerTL]} />
            <View style={[styles.corner, styles.cornerTR]} />
            <View style={[styles.corner, styles.cornerBL]} />
            <View style={[styles.corner, styles.cornerBR]} />
          </View>
          <Text style={styles.hint}>Align QR code within the frame</Text>
        </View>

        <View style={styles.bottomSection}>
          <View style={styles.tabBar}>
            <TouchableOpacity style={[styles.tab, !showHistory && styles.tabActive]} onPress={() => setShowHistory(false)} accessibilityRole="tab" accessibilityState={{ selected: !showHistory }}>
              <Text style={[styles.tabText, !showHistory && styles.tabTextActive]}>Scanner</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.tab, showHistory && styles.tabActive]} onPress={() => setShowHistory(true)} accessibilityRole="tab" accessibilityState={{ selected: showHistory }}>
              <Text style={[styles.tabText, showHistory && styles.tabTextActive]}>History</Text>
            </TouchableOpacity>
          </View>

          {showHistory && (
            <FlatList
              data={SCAN_HISTORY}
              keyExtractor={(item) => item.id}
              style={styles.historyList}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.historyItem} accessibilityRole="button" accessibilityLabel={\\\`\\\${item.type}: \\\${item.content}\\\`}>
                  <Text style={styles.historyIcon}>{item.icon}</Text>
                  <View style={styles.historyContent}>
                    <Text style={styles.historyType}>{item.type}</Text>
                    <Text style={styles.historyText} numberOfLines={1}>{item.content}</Text>
                  </View>
                  <Text style={styles.historyTime}>{item.time}</Text>
                </TouchableOpacity>
              )}
            />
          )}
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  cameraPlaceholder: { ...StyleSheet.absoluteFillObject, backgroundColor: '#1a1a1a', alignItems: 'center', justifyContent: 'center' },
  cameraText: { fontSize: 16, color: '#555' },
  overlay: { flex: 1 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: Platform.OS === 'ios' ? 8 : 16 },
  topButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' },
  topButtonIcon: { fontSize: 20, color: '#FFFFFF' },
  title: { fontSize: 17, fontWeight: '600', color: '#FFFFFF' },
  viewfinderArea: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  viewfinder: { width: VIEWFINDER_SIZE, height: VIEWFINDER_SIZE, position: 'relative' },
  corner: { position: 'absolute', width: 32, height: 32, borderColor: '${t.primary}' },
  cornerTL: { top: 0, left: 0, borderTopWidth: 4, borderLeftWidth: 4, borderTopLeftRadius: 8 },
  cornerTR: { top: 0, right: 0, borderTopWidth: 4, borderRightWidth: 4, borderTopRightRadius: 8 },
  cornerBL: { bottom: 0, left: 0, borderBottomWidth: 4, borderLeftWidth: 4, borderBottomLeftRadius: 8 },
  cornerBR: { bottom: 0, right: 0, borderBottomWidth: 4, borderRightWidth: 4, borderBottomRightRadius: 8 },
  hint: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 24 },
  bottomSection: { paddingHorizontal: 20, paddingBottom: 20 },
  tabBar: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: 4, marginBottom: 12 },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  tabActive: { backgroundColor: '${t.primary}' },
  tabText: { fontSize: 14, fontWeight: '600', color: 'rgba(255,255,255,0.5)' },
  tabTextActive: { color: '#FFFFFF' },
  historyList: { maxHeight: 200 },
  historyItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.1)' },
  historyIcon: { fontSize: 20, width: 36 },
  historyContent: { flex: 1 },
  historyType: { fontSize: 13, fontWeight: '600', color: '#FFFFFF' },
  historyText: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 1 },
  historyTime: { fontSize: 12, color: 'rgba(255,255,255,0.4)' },
});

export default ${name};
`;
  }

  // ── Map / Location Screen (Utility) ────────────────────────────────

  private generateMapLocationScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Map view with search, location cards, and nearby places"}
 * Generated by Mokkoi
 */
interface Place {
  id: string;
  name: string;
  category: string;
  distance: string;
  rating: number;
  icon: string;
}

const NEARBY_PLACES: Place[] = [
  { id: '1', name: 'Central Coffee', category: 'Cafe', distance: '0.2 mi', rating: 4.7, icon: '\\u2615' },
  { id: '2', name: 'Green Park', category: 'Park', distance: '0.5 mi', rating: 4.5, icon: '\\uD83C\\uDF33' },
  { id: '3', name: 'City Gym', category: 'Fitness', distance: '0.8 mi', rating: 4.3, icon: '\\uD83C\\uDFCB\\uFE0F' },
  { id: '4', name: 'Metro Station', category: 'Transit', distance: '0.3 mi', rating: 4.0, icon: '\\uD83D\\uDE87' },
  { id: '5', name: 'Fresh Market', category: 'Grocery', distance: '0.4 mi', rating: 4.6, icon: '\\uD83E\\uDD51' },
];

const ${name} = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapText}>Map View</Text>
        <View style={styles.mapPin}>
          <Text style={styles.pinIcon}>\\uD83D\\uDCCD</Text>
        </View>
      </View>

      <SafeAreaView style={styles.overlayTop}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>\\uD83D\\uDD0D</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search places..."
            placeholderTextColor="${t.textSecondary}"
            value={searchQuery}
            onChangeText={setSearchQuery}
            accessibilityLabel="Search places"
          />
          <TouchableOpacity style={styles.filterButton} accessibilityRole="button" accessibilityLabel="Filter results">
            <Text style={styles.filterIcon}>\\u2699\\uFE0F</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <View style={styles.bottomSheet}>
        <View style={styles.handle} />
        <Text style={styles.sheetTitle}>Nearby Places</Text>
        <ScrollView style={styles.placesList} contentContainerStyle={styles.placesContent}>
          {NEARBY_PLACES.map((place) => (
            <TouchableOpacity key={place.id} style={styles.placeCard} activeOpacity={0.7} accessibilityRole="button" accessibilityLabel={\\\`\\\${place.name}, \\\${place.category}, \\\${place.distance} away, \\\${place.rating} stars\\\`}>
              <View style={styles.placeIcon}>
                <Text style={styles.placeEmoji}>{place.icon}</Text>
              </View>
              <View style={styles.placeInfo}>
                <Text style={styles.placeName}>{place.name}</Text>
                <View style={styles.placeDetails}>
                  <Text style={styles.placeCategory}>{place.category}</Text>
                  <Text style={styles.placeDot}>\\u00b7</Text>
                  <Text style={styles.placeDistance}>{place.distance}</Text>
                  <Text style={styles.placeDot}>\\u00b7</Text>
                  <Text style={styles.placeRating}>\\u2605 {place.rating}</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.directionsButton} accessibilityRole="button" accessibilityLabel={\\\`Directions to \\\${place.name}\\\`}>
                <Text style={styles.directionsIcon}>\\u27A4</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  mapPlaceholder: { flex: 1, backgroundColor: '${t.surface}', alignItems: 'center', justifyContent: 'center' },
  mapText: { fontSize: 18, color: '${t.textSecondary}' },
  mapPin: { position: 'absolute', top: '45%', left: '48%' },
  pinIcon: { fontSize: 32 },
  overlayTop: { position: 'absolute', top: 0, left: 0, right: 0 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '${t.background}', margin: 16, marginTop: Platform.OS === 'ios' ? 52 : 16, borderRadius: 12, paddingHorizontal: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15, color: '${t.text}', paddingVertical: 14 },
  filterButton: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  filterIcon: { fontSize: 18 },
  bottomSheet: { backgroundColor: '${t.background}', borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingTop: 12, maxHeight: '45%' },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '${t.border}', alignSelf: 'center', marginBottom: 16 },
  sheetTitle: { fontSize: 18, fontWeight: '700', color: '${t.text}', paddingHorizontal: 20, marginBottom: 12 },
  placesList: { flex: 1 },
  placesContent: { paddingHorizontal: 20, paddingBottom: 20 },
  placeCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '${t.surface}', borderRadius: 12, padding: 14, marginBottom: 8 },
  placeIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: '${t.background}', alignItems: 'center', justifyContent: 'center' },
  placeEmoji: { fontSize: 20 },
  placeInfo: { flex: 1, marginLeft: 12 },
  placeName: { fontSize: 15, fontWeight: '600', color: '${t.text}' },
  placeDetails: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  placeCategory: { fontSize: 12, color: '${t.textSecondary}' },
  placeDot: { fontSize: 8, color: '${t.textSecondary}' },
  placeDistance: { fontSize: 12, color: '${t.textSecondary}' },
  placeRating: { fontSize: 12, color: '#F59E0B' },
  directionsButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: '${t.primary}', alignItems: 'center', justifyContent: 'center' },
  directionsIcon: { fontSize: 14, color: '#FFFFFF' },
});

export default ${name};
`;
  }

  // ── Media Gallery Screen (Utility) ─────────────────────────────────

  private generateMediaGalleryScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Media gallery with photo grid, albums, and select mode"}
 * Generated by Mokkoi
 */
interface Album {
  id: string;
  name: string;
  count: number;
  icon: string;
}

const ALBUMS: Album[] = [
  { id: '1', name: 'All Photos', count: 842, icon: '\\uD83D\\uDCF7' },
  { id: '2', name: 'Favorites', count: 56, icon: '\\u2764\\uFE0F' },
  { id: '3', name: 'Videos', count: 23, icon: '\\uD83C\\uDFA5' },
  { id: '4', name: 'Screenshots', count: 134, icon: '\\uD83D\\uDCF1' },
  { id: '5', name: 'Travel', count: 210, icon: '\\u2708\\uFE0F' },
];

const PHOTOS = Array.from({ length: 24 }, (_, i) => ({
  id: String(i + 1),
  color: ['${t.primary}', '${t.accent}', '${t.success}', '${t.error}', '#8B5CF6', '#F59E0B'][i % 6],
}));

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PHOTO_SIZE = (SCREEN_WIDTH - 20 * 2 - 4 * 2) / 3;

const ${name} = () => {
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [view, setView] = useState<'photos' | 'albums'>('photos');

  const toggleSelect = (id: string) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <View style={styles.header}>
        <Text style={styles.screenTitle} accessibilityRole="header">Gallery</Text>
        <TouchableOpacity style={styles.selectButton} onPress={() => { setSelectMode(!selectMode); setSelected(new Set()); }} accessibilityRole="button" accessibilityLabel={selectMode ? 'Cancel selection' : 'Select photos'}>
          <Text style={styles.selectText}>{selectMode ? 'Cancel' : 'Select'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabBar}>
        <TouchableOpacity style={[styles.tab, view === 'photos' && styles.tabActive]} onPress={() => setView('photos')} accessibilityRole="tab" accessibilityState={{ selected: view === 'photos' }}>
          <Text style={[styles.tabText, view === 'photos' && styles.tabTextActive]}>Photos</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, view === 'albums' && styles.tabActive]} onPress={() => setView('albums')} accessibilityRole="tab" accessibilityState={{ selected: view === 'albums' }}>
          <Text style={[styles.tabText, view === 'albums' && styles.tabTextActive]}>Albums</Text>
        </TouchableOpacity>
      </View>

      {view === 'photos' ? (
        <FlatList
          data={PHOTOS}
          numColumns={3}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.gridRow}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.photoCell, { backgroundColor: item.color + '40' }]}
              onPress={() => selectMode ? toggleSelect(item.id) : null}
              activeOpacity={selectMode ? 0.7 : 1}
              accessibilityRole={selectMode ? 'checkbox' : 'image'}
              accessibilityState={selectMode ? { checked: selected.has(item.id) } : undefined}
            >
              {selectMode && (
                <View style={[styles.checkCircle, selected.has(item.id) && styles.checkCircleSelected]}>
                  {selected.has(item.id) && <Text style={styles.checkMark}>\\u2713</Text>}
                </View>
              )}
            </TouchableOpacity>
          )}
        />
      ) : (
        <FlatList
          data={ALBUMS}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.albumList}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.albumRow} accessibilityRole="button" accessibilityLabel={\\\`Album: \\\${item.name}, \\\${item.count} items\\\`}>
              <View style={styles.albumCover}>
                <Text style={styles.albumIcon}>{item.icon}</Text>
              </View>
              <View style={styles.albumInfo}>
                <Text style={styles.albumName}>{item.name}</Text>
                <Text style={styles.albumCount}>{item.count} items</Text>
              </View>
              <Text style={styles.chevron}>\\u203A</Text>
            </TouchableOpacity>
          )}
        />
      )}

      {selectMode && selected.size > 0 && (
        <View style={styles.selectionBar}>
          <Text style={styles.selectionText}>{selected.size} selected</Text>
          <View style={styles.selectionActions}>
            <TouchableOpacity style={styles.actionButton} accessibilityRole="button" accessibilityLabel="Share selected">
              <Text style={styles.actionIcon}>\\u27A4</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} accessibilityRole="button" accessibilityLabel="Delete selected">
              <Text style={styles.actionIcon}>\\uD83D\\uDDD1</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: Platform.OS === 'ios' ? 8 : 16 },
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}' },
  selectButton: { paddingVertical: 8, paddingHorizontal: 16 },
  selectText: { fontSize: 15, fontWeight: '600', color: '${t.primary}' },
  tabBar: { flexDirection: 'row', marginHorizontal: 20, marginVertical: 12, backgroundColor: '${t.surface}', borderRadius: 12, padding: 4 },
  tab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 10 },
  tabActive: { backgroundColor: '${t.primary}' },
  tabText: { fontSize: 14, fontWeight: '600', color: '${t.textSecondary}' },
  tabTextActive: { color: '#FFFFFF' },
  grid: { paddingHorizontal: 20, paddingBottom: 40 },
  gridRow: { gap: 4, marginBottom: 4 },
  photoCell: { width: PHOTO_SIZE, height: PHOTO_SIZE, borderRadius: 4, position: 'relative' },
  checkCircle: { position: 'absolute', top: 6, right: 6, width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  checkCircleSelected: { backgroundColor: '${t.primary}', borderColor: '${t.primary}' },
  checkMark: { fontSize: 12, color: '#FFFFFF', fontWeight: '700' },
  albumList: { paddingHorizontal: 20, paddingBottom: 40 },
  albumRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '${t.surface}', borderRadius: 12, padding: 12, marginBottom: 8 },
  albumCover: { width: 56, height: 56, borderRadius: 8, backgroundColor: '${t.background}', alignItems: 'center', justifyContent: 'center' },
  albumIcon: { fontSize: 24 },
  albumInfo: { flex: 1, marginLeft: 12 },
  albumName: { fontSize: 16, fontWeight: '600', color: '${t.text}' },
  albumCount: { fontSize: 13, color: '${t.textSecondary}', marginTop: 2 },
  chevron: { fontSize: 22, color: '${t.textSecondary}' },
  selectionBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '${t.surface}', paddingVertical: 12, paddingHorizontal: 20, borderTopWidth: 1, borderTopColor: '${t.border}' },
  selectionText: { fontSize: 15, fontWeight: '600', color: '${t.text}' },
  selectionActions: { flexDirection: 'row', gap: 12 },
  actionButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: '${t.primary}', alignItems: 'center', justifyContent: 'center' },
  actionIcon: { fontSize: 16, color: '#FFFFFF' },
});

export default ${name};
`;
  }

  // ── Calendar / Schedule Screen (Utility) ───────────────────────────

  private generateCalendarScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Calendar with month view, event list, and add event"}
 * Generated by Mokkoi
 */
interface CalendarEvent {
  id: string;
  title: string;
  time: string;
  duration: string;
  color: string;
  location?: string;
}

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

const EVENTS: CalendarEvent[] = [
  { id: '1', title: 'Team Standup', time: '9:00 AM', duration: '30 min', color: '${t.primary}', location: 'Zoom' },
  { id: '2', title: 'Design Review', time: '11:00 AM', duration: '1 hr', color: '${t.accent}', location: 'Room 204' },
  { id: '3', title: 'Lunch with Sarah', time: '12:30 PM', duration: '1 hr', color: '${t.success}', location: 'Cafe Blue' },
  { id: '4', title: 'Sprint Planning', time: '2:00 PM', duration: '1.5 hr', color: '#8B5CF6', location: 'Main Conference' },
  { id: '5', title: 'Gym', time: '6:00 PM', duration: '1 hr', color: '#F59E0B' },
];

const ${name} = () => {
  const [selectedDay, setSelectedDay] = useState(15);
  const today = 15;

  const calendarDays = Array.from({ length: 35 }, (_, i) => {
    const day = i - 5;
    return day >= 1 && day <= 31 ? day : null;
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity accessibilityRole="button" accessibilityLabel="Previous month">
            <Text style={styles.navArrow}>\\u2039</Text>
          </TouchableOpacity>
          <Text style={styles.monthTitle} accessibilityRole="header">March 2026</Text>
          <TouchableOpacity accessibilityRole="button" accessibilityLabel="Next month">
            <Text style={styles.navArrow}>\\u203A</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.calendar}>
          <View style={styles.weekHeader}>
            {DAYS.map((d, i) => (
              <Text key={i} style={styles.weekDay}>{d}</Text>
            ))}
          </View>
          <View style={styles.daysGrid}>
            {calendarDays.map((day, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.dayCell, day === selectedDay && styles.dayCellSelected, day === today && day !== selectedDay && styles.dayCellToday]}
                onPress={() => day && setSelectedDay(day)}
                disabled={!day}
                accessibilityRole="button"
                accessibilityLabel={day ? \\\`March \\\${day}\\\` : undefined}
                accessibilityState={day ? { selected: day === selectedDay } : undefined}
              >
                <Text style={[styles.dayText, day === selectedDay && styles.dayTextSelected, !day && styles.dayTextEmpty]}>
                  {day || ''}
                </Text>
                {day && [8, 12, 15, 22].includes(day) && <View style={[styles.eventDot, day === selectedDay && styles.eventDotSelected]} />}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.eventsSection}>
          <View style={styles.eventsSectionHeader}>
            <Text style={styles.sectionTitle}>March {selectedDay}</Text>
            <Text style={styles.eventCount}>{EVENTS.length} events</Text>
          </View>

          {EVENTS.map((event) => (
            <TouchableOpacity key={event.id} style={styles.eventCard} activeOpacity={0.7} accessibilityRole="button" accessibilityLabel={\\\`\\\${event.title} at \\\${event.time}, \\\${event.duration}\\\`}>
              <View style={[styles.eventBar, { backgroundColor: event.color }]} />
              <View style={styles.eventContent}>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.eventTime}>{event.time} \\u00b7 {event.duration}</Text>
                {event.location && <Text style={styles.eventLocation}>\\uD83D\\uDCCD {event.location}</Text>}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.addButton} accessibilityRole="button" accessibilityLabel="Add event">
          <Text style={styles.addButtonText}>+ Add Event</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '${t.background}' },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: Platform.OS === 'ios' ? 8 : 16, marginBottom: 20 },
  navArrow: { fontSize: 28, color: '${t.textSecondary}', padding: 8 },
  monthTitle: { fontSize: 20, fontWeight: '700', color: '${t.text}' },
  calendar: { backgroundColor: '${t.surface}', borderRadius: 16, padding: 16, marginBottom: 24 },
  weekHeader: { flexDirection: 'row', marginBottom: 8 },
  weekDay: { flex: 1, textAlign: 'center', fontSize: 13, fontWeight: '600', color: '${t.textSecondary}' },
  daysGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: { width: '14.28%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center' },
  dayCellSelected: { backgroundColor: '${t.primary}', borderRadius: 20 },
  dayCellToday: { borderWidth: 1, borderColor: '${t.primary}', borderRadius: 20 },
  dayText: { fontSize: 15, color: '${t.text}' },
  dayTextSelected: { color: '#FFFFFF', fontWeight: '700' },
  dayTextEmpty: { color: 'transparent' },
  eventDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '${t.primary}', marginTop: 2 },
  eventDotSelected: { backgroundColor: '#FFFFFF' },
  eventsSection: { marginBottom: 16 },
  eventsSectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '${t.text}' },
  eventCount: { fontSize: 13, color: '${t.textSecondary}' },
  eventCard: { flexDirection: 'row', backgroundColor: '${t.surface}', borderRadius: 12, overflow: 'hidden', marginBottom: 8 },
  eventBar: { width: 4 },
  eventContent: { flex: 1, padding: 14 },
  eventTitle: { fontSize: 15, fontWeight: '600', color: '${t.text}' },
  eventTime: { fontSize: 13, color: '${t.textSecondary}', marginTop: 4 },
  eventLocation: { fontSize: 12, color: '${t.textSecondary}', marginTop: 4 },
  addButton: { backgroundColor: '${t.primary}', borderRadius: 12, paddingVertical: 16, alignItems: 'center' },
  addButtonText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});

export default ${name};
`;
  }

  // ── Analytics / Stats Screen (Utility) ─────────────────────────────

  private generateAnalyticsScreen(p: GenerateParams): string {
    const name = this.toPascalCase(p.name);
    const t = p.tokens;

    return `import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';

/**
 * ${name}
 * ${p.description || "Analytics dashboard with metric cards, charts, and date range picker"}
 * Generated by Mokkoi
 */
interface Metric {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: string;
}

const METRICS: Metric[] = [
  { label: 'Total Views', value: '124.5K', change: '+18.2%', positive: true, icon: '\\uD83D\\uDC41' },
  { label: 'Conversions', value: '3,842', change: '+12.5%', positive: true, icon: '\\uD83C\\uDFAF' },
  { label: 'Bounce Rate', value: '32.1%', change: '-4.3%', positive: true, icon: '\\uD83D\\uDCC9' },
  { label: 'Avg. Duration', value: '4m 32s', change: '+8.1%', positive: true, icon: '\\u23F1' },
];

const DATE_RANGES = ['24h', '7d', '30d', '90d', '1y'];

const CHART_DATA = [
  { label: 'Mon', value: 65 },
  { label: 'Tue', value: 78 },
  { label: 'Wed', value: 52 },
  { label: 'Thu', value: 88 },
  { label: 'Fri', value: 95 },
  { label: 'Sat', value: 72 },
  { label: 'Sun', value: 60 },
];

const TOP_SOURCES = [
  { name: 'Direct', value: '42%', count: '52.4K', color: '${t.primary}' },
  { name: 'Social Media', value: '28%', count: '34.8K', color: '${t.accent}' },
  { name: 'Search', value: '18%', count: '22.4K', color: '${t.success}' },
  { name: 'Referral', value: '8%', count: '10.2K', color: '#F59E0B' },
  { name: 'Email', value: '4%', count: '4.7K', color: '#8B5CF6' },
];

const ${name} = () => {
  const [dateRange, setDateRange] = useState('7d');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="${t.background}" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.screenTitle} accessibilityRole="header">Analytics</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateRanges}>
          {DATE_RANGES.map((range) => (
            <TouchableOpacity
              key={range}
              style={[styles.dateChip, dateRange === range && styles.dateChipActive]}
              onPress={() => setDateRange(range)}
              accessibilityRole="button"
              accessibilityState={{ selected: dateRange === range }}
            >
              <Text style={[styles.dateChipText, dateRange === range && styles.dateChipTextActive]}>{range}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.metricsGrid}>
          {METRICS.map((metric, i) => (
            <View key={i} style={styles.metricCard} accessibilityLabel={\\\`\\\${metric.label}: \\\${metric.value}, \\\${metric.change}\\\`}>
              <View style={styles.metricHeader}>
                <Text style={styles.metricIcon}>{metric.icon}</Text>
                <Text style={[styles.metricChange, metric.positive ? styles.positive : styles.negative]}>{metric.change}</Text>
              </View>
              <Text style={styles.metricValue}>{metric.value}</Text>
              <Text style={styles.metricLabel}>{metric.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Traffic Overview</Text>
          <View style={styles.chartArea} accessibilityLabel="Weekly traffic bar chart">
            {CHART_DATA.map((point, i) => (
              <View key={i} style={styles.chartCol}>
                <View style={[styles.chartBar, { height: point.value }]} />
                <Text style={styles.chartLabel}>{point.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sourcesCard}>
          <Text style={styles.sourcesTitle}>Top Sources</Text>
          {TOP_SOURCES.map((source, i) => (
            <View key={i} style={styles.sourceRow} accessibilityLabel={\\\`\\\${source.name}: \\\${source.value}, \\\${source.count} visits\\\`}>
              <View style={[styles.sourceDot, { backgroundColor: source.color }]} />
              <Text style={styles.sourceName}>{source.name}</Text>
              <Text style={styles.sourceCount}>{source.count}</Text>
              <Text style={styles.sourcePercent}>{source.value}</Text>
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
  screenTitle: { fontSize: 32, fontWeight: '700', color: '${t.text}', marginTop: Platform.OS === 'ios' ? 8 : 16, marginBottom: 16 },
  dateRanges: { gap: 8, marginBottom: 20 },
  dateChip: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, backgroundColor: '${t.surface}' },
  dateChipActive: { backgroundColor: '${t.primary}' },
  dateChipText: { fontSize: 13, fontWeight: '600', color: '${t.textSecondary}' },
  dateChipTextActive: { color: '#FFFFFF' },
  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  metricCard: { width: '48%', flexGrow: 1, backgroundColor: '${t.surface}', borderRadius: 16, padding: 16 },
  metricHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  metricIcon: { fontSize: 20 },
  metricChange: { fontSize: 12, fontWeight: '600' },
  positive: { color: '${t.success}' },
  negative: { color: '${t.error}' },
  metricValue: { fontSize: 24, fontWeight: '700', color: '${t.text}' },
  metricLabel: { fontSize: 13, color: '${t.textSecondary}', marginTop: 4 },
  chartCard: { backgroundColor: '${t.surface}', borderRadius: 16, padding: 20, marginBottom: 16 },
  chartTitle: { fontSize: 16, fontWeight: '600', color: '${t.text}', marginBottom: 16 },
  chartArea: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 120 },
  chartCol: { alignItems: 'center', flex: 1 },
  chartBar: { width: 24, backgroundColor: '${t.primary}', borderRadius: 4, marginBottom: 8 },
  chartLabel: { fontSize: 11, color: '${t.textSecondary}' },
  sourcesCard: { backgroundColor: '${t.surface}', borderRadius: 16, padding: 20 },
  sourcesTitle: { fontSize: 16, fontWeight: '600', color: '${t.text}', marginBottom: 16 },
  sourceRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '${t.border}' },
  sourceDot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  sourceName: { flex: 1, fontSize: 14, color: '${t.text}' },
  sourceCount: { fontSize: 13, color: '${t.textSecondary}', marginRight: 12 },
  sourcePercent: { fontSize: 14, fontWeight: '600', color: '${t.text}', minWidth: 40, textAlign: 'right' },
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
