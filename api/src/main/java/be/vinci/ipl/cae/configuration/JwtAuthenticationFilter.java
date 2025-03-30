package be.vinci.ipl.cae.configuration;

import be.vinci.ipl.cae.models.entities.Role;
import be.vinci.ipl.cae.models.entities.User;
import be.vinci.ipl.cae.services.UserService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.web.filter.OncePerRequestFilter;

/**
 * JwtAuthenticationFilter to handle user authentication.
 */
@Configuration
public class JwtAuthenticationFilter extends OncePerRequestFilter {

  private final UserService userService;

  /**
   * Constructor for JwtAuthenticationFilter.
   *
   * @param userService the injected UserService.
   */
  public JwtAuthenticationFilter(UserService userService) {
    this.userService = userService;
  }

  /**
   * Filter to handle user authentication.
   *
   * @param request     the request.
   * @param response    the response.
   * @param filterChain the filter chain.
   * @throws ServletException the servlet exception.
   * @throws IOException      the IO exception.
   */
  @Override
  protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
      FilterChain filterChain) throws ServletException, IOException {
    response.setHeader("Access-Control-Allow-Origin", "*");
    response.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
    response.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    String token = request.getHeader("Authorization");
    if (token != null) {
      String email = userService.verifyJwtToken(token.replace("Bearer ", ""));
      if (email != null) {
        User user = userService.readOneFromEmail(email);
        if (user != null) {
          Role role = user.getRole();
          List<GrantedAuthority> authorities = new ArrayList<>();
          if ("manager".equals(role.getRole())) {
            request.setAttribute("requesterId", user.getId());
            authorities.add(new SimpleGrantedAuthority("ROLE_MANAGER"));
          } else if ("customer".equals(role.getRole())) {
            request.setAttribute("requesterId", user.getId());
            authorities.add(new SimpleGrantedAuthority("ROLE_CUSTOMER"));
          } else if ("producer".equals(role.getRole())) {
            request.setAttribute("requesterId", user.getId());
            authorities.add(new SimpleGrantedAuthority("ROLE_PRODUCER"));
          } else if ("volunteer".equals(role.getRole())) {
            authorities.add(new SimpleGrantedAuthority("ROLE_VOLUNTEER"));
          } else {
            response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Invalid role");
            return;
          }
          UsernamePasswordAuthenticationToken authentication =
              new UsernamePasswordAuthenticationToken(
                  user, null, authorities);
          authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
          SecurityContextHolder.getContext().setAuthentication(authentication);
        } else { // If user cannot be found in db
          response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "User not found");
          return;
        }
      } else { // token is not valid
        response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Invalid token");
        return;
      }
    }
    filterChain.doFilter(request, response);
  }
}
