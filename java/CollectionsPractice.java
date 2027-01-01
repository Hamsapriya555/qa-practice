import java.util.HashMap;
import java.util.HashSet;

public class CollectionsPractice {

    public static void main(String[] args) {

        String sentence = "java testing java automation testing";

        HashMap<String, Integer> frequency = new HashMap<>();

        for (String word : sentence.split(" ")) {
            frequency.put(
                word,
                frequency.getOrDefault(word, 0) + 1
            );
        }

        System.out.println("Word frequency: " + frequency);

        // Exercise 3: Find duplicate numbers

        int[] numbers = {1, 2, 3, 2, 4, 5, 3};

        HashSet<Integer> seen = new HashSet<>();
        HashSet<Integer> duplicates = new HashSet<>();

        for (int number : numbers) {
            if (!seen.add(number)) {
                duplicates.add(number);
            }
        }

        System.out.println("Duplicates: " + duplicates);
    }
}
