public class Basics {

    static String reverse(String text) {
        String result = "";

        for (int i = text.length() - 1; i >= 0; i--) {
            result += text.charAt(i);
        }

        return result;
    }

    static boolean isPalindrome(String text) {
        return text.equals(reverse(text));
    }

    public static void main(String[] args) {

        System.out.println("Reversed: " + reverse("Hello"));

        System.out.println("madam: " + isPalindrome("madam"));

        System.out.println("hello: " + isPalindrome("hello"));
    }
}