#!/usr/bin/env python3
#
# This work is licensed under the MIT License.  Please see the LICENSE file or
# http://opensource.org/licenses/MIT.

from .patchewtest import PatchewTestCase, main


class SearchHelpTest(PatchewTestCase):
    def test_search_help_page(self):
        resp = self.client.get("/search-help")
        self.assertEqual(resp.status_code, 200)
        html = resp.content.decode()
        self.assertIn('<div class="search-help-content">', html)
        self.assertIn("Using Patchew Search", html)
        self.assertIn("Supported filter types", html)
        self.assertIn('id="search-help"', html)
        self.assertIn('aria-haspopup="dialog"', html)
        self.assertIn('aria-expanded="false"', html)

    def test_search_help_fragment(self):
        resp = self.client.get("/search-help?fragment=1")
        self.assertEqual(resp.status_code, 200)
        html = resp.content.decode()
        self.assertIn('<div class="search-help-content">', html)
        self.assertIn("Using Patchew Search", html)
        self.assertIn("Supported filter types", html)
        self.assertNotIn("<html", html)
        self.assertNotIn("<nav", html)

    def test_search_help_trigger_on_search_page(self):
        resp = self.client.get("/search", {"q": "is:reviewed"})
        self.assertEqual(resp.status_code, 200)
        html = resp.content.decode()
        self.assertIn('value="is:reviewed"', html)
        self.assertIn('id="search-help"', html)
        self.assertIn('aria-haspopup="dialog"', html)


if __name__ == "__main__":
    main()
