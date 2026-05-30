package com.althea.catalog.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

@Configuration
public class CorsConfig {

	private static final String VERCEL_ORIGIN_PATTERN = "https://*.vercel.app";

	@Value("${FRONTEND_URL:http://localhost:3000}")
	private String frontendUrl;

	@Bean
	public CorsFilter corsFilter() {
		CorsConfiguration config = new CorsConfiguration();
		config.addAllowedOriginPattern(normalizeOrigin(frontendUrl));
		config.addAllowedOriginPattern(VERCEL_ORIGIN_PATTERN);
		config.addAllowedOriginPattern("http://localhost:3000");
		config.addAllowedOriginPattern("http://127.0.0.1:3000");
		config.addAllowedHeader("*");
		config.addAllowedMethod("*");

		UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
		source.registerCorsConfiguration("/**", config);
		return new CorsFilter(source);
	}

	private static String normalizeOrigin(String url) {
		if (url == null || url.isBlank()) {
			return "http://localhost:3000";
		}
		return url.replaceAll("/$", "");
	}

}
