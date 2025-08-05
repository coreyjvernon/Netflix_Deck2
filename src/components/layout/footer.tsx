'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-dark border-t border-slate/30 py-12"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-br from-gold to-goldH rounded-lg flex items-center justify-center mr-3">
              <span className="text-dark font-display font-bold text-sm">C</span>
            </div>
            <div>
              <span className="font-display text-lg font-bold text-white mr-4">
                CASEE
              </span>
              <span className="text-muted text-sm">
                © {currentYear} Revenue's Tactical Commander
              </span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://twitter.com/{{TWITTER_HANDLE}}"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted hover:text-teal transition-colors duration-200"
              aria-label="Follow us on Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/company/{{LINKEDIN_HANDLE}}"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted hover:text-teal transition-colors duration-200"
              aria-label="Connect on LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/{{GITHUB_HANDLE}}"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted hover:text-teal transition-colors duration-200"
              aria-label="View on GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Legal Links */}
        <div className="mt-6 pt-6 border-t border-slate/30 text-center">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted">
            <a href="/privacy" className="hover:text-white transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-white transition-colors duration-200">
              Terms of Service
            </a>
            <a href="/contact" className="hover:text-white transition-colors duration-200">
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Analytics Script (Plausible) */}
      <script 
        defer 
        data-domain="{{PLAUSIBLE_DOMAIN}}" 
        src="https://plausible.io/js/script.js"
      />
    </motion.footer>
  );
};