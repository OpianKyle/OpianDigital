import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 font-heading text-xl font-bold mb-4">
              <div className="h-8 w-8 rounded-md bg-primary" />
              DigitalVault
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted marketplace for premium digital products.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Products</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/category/ebooks">
                  <a className="text-muted-foreground hover:text-foreground transition-colors">
                    Ebooks
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/category/courses">
                  <a className="text-muted-foreground hover:text-foreground transition-colors">
                    Courses
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/category/podcasts">
                  <a className="text-muted-foreground hover:text-foreground transition-colors">
                    Podcasts
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/category/templates">
                  <a className="text-muted-foreground hover:text-foreground transition-colors">
                    Templates
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about">
                  <a className="text-muted-foreground hover:text-foreground transition-colors">
                    About Us
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-muted-foreground hover:text-foreground transition-colors">
                    Contact
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/creators">
                  <a className="text-muted-foreground hover:text-foreground transition-colors">
                    For Creators
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy">
                  <a className="text-muted-foreground hover:text-foreground transition-colors">
                    Privacy Policy
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/terms">
                  <a className="text-muted-foreground hover:text-foreground transition-colors">
                    Terms of Service
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/refunds">
                  <a className="text-muted-foreground hover:text-foreground transition-colors">
                    Refund Policy
                  </a>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} DigitalVault. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
