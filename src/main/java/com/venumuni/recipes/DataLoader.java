package com.venumuni.recipes;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.venumuni.recipes.entity.Recipe;
import com.venumuni.recipes.repository.RecipeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.io.InputStream;
import java.util.Map;

@Component
public class DataLoader implements CommandLineRunner {

    private final RecipeRepository recipeRepository;

    public DataLoader(RecipeRepository recipeRepository) {
        this.recipeRepository = recipeRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (recipeRepository.count() == 0) {
            ObjectMapper mapper = new ObjectMapper();

            // ✅ Load JSON file from resources (classpath-safe)
            InputStream inputStream = getClass().getClassLoader().getResourceAsStream("US_recipes.json");

            Map<String, Object> data = mapper.readValue(
                    inputStream,
                    new TypeReference<Map<String, Object>>() {}
            );

            for (Object obj : data.values()) {
                Map<String, Object> rec = (Map<String, Object>) obj;
                Recipe r = new Recipe();

                r.setCuisine((String) rec.get("cuisine"));
                r.setTitle((String) rec.get("title"));

                Object rating = rec.get("rating");
                r.setRating(rating != null && !"NaN".equals(rating.toString())
                        ? Float.parseFloat(rating.toString()) : null);

                Object prep = rec.get("prep_time");
                r.setPrep_time(prep != null && !"NaN".equals(prep.toString())
                        ? Integer.parseInt(prep.toString()) : null);

                Object cook = rec.get("cook_time");
                r.setCook_time(cook != null && !"NaN".equals(cook.toString())
                        ? Integer.parseInt(cook.toString()) : null);

                Object total = rec.get("total_time");
                r.setTotal_time(total != null && !"NaN".equals(total.toString())
                        ? Integer.parseInt(total.toString()) : null);

                r.setDescription((String) rec.get("description"));
                r.setNutrients(mapper.writeValueAsString(rec.get("nutrients")));
                r.setServes((String) rec.get("serves"));

                recipeRepository.save(r);
            }

            System.out.println("✅ JSON data loaded into MySQL database.");
        }
    }
}
