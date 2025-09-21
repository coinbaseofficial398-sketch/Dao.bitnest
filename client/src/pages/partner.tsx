import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Partner() {
  const [partnershipForm, setPartnershipForm] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    partnershipType: "",
    description: "",
    website: "",
    expectedVolume: ""
  });

  const { toast } = useToast();

  const partnershipTypes = [
    { value: "strategic", label: "Strategic Partnership", description: "Long-term collaboration and integration" },
    { value: "liquidity", label: "Liquidity Provider", description: "Provide liquidity to BitNest protocols" },
    { value: "technology", label: "Technology Partner", description: "Technical integration and development" },
    { value: "marketing", label: "Marketing Partner", description: "Joint marketing and promotion" },
    { value: "institutional", label: "Institutional Partner", description: "Institutional services and products" }
  ];

  const partnerBenefits = [
    {
      title: "Revenue Sharing",
      description: "Earn a percentage of revenue generated through your partnership",
      icon: "fas fa-chart-line",
      color: "bg-green-500/20 text-green-400"
    },
    {
      title: "API Access",
      description: "Full access to BitNest APIs and developer resources",
      icon: "fas fa-code",
      color: "bg-blue-500/20 text-blue-400"
    },
    {
      title: "Co-marketing",
      description: "Joint marketing campaigns and promotional opportunities",
      icon: "fas fa-bullhorn",
      color: "bg-purple-500/20 text-purple-400"
    },
    {
      title: "Priority Support",
      description: "Dedicated support team and priority issue resolution",
      icon: "fas fa-headset",
      color: "bg-orange-500/20 text-orange-400"
    },
    {
      title: "White Label Solutions",
      description: "Branded solutions for your customers and users",
      icon: "fas fa-tag",
      color: "bg-pink-500/20 text-pink-400"
    },
    {
      title: "Technical Integration",
      description: "Seamless integration with your existing systems",
      icon: "fas fa-puzzle-piece",
      color: "bg-cyan-500/20 text-cyan-400"
    }
  ];

  const currentPartners = [
    {
      name: "ChainLink",
      type: "Oracle Provider",
      description: "Providing reliable price feeds and external data",
      logo: "fas fa-link",
      status: "Active"
    },
    {
      name: "MetaMask",
      type: "Wallet Integration",
      description: "Seamless wallet connection and transaction signing",
      logo: "fab fa-firefox",
      status: "Active"
    },
    {
      name: "CoinGecko",
      type: "Data Provider",
      description: "Market data and analytics integration",
      logo: "fas fa-chart-bar",
      status: "Active"
    },
    {
      name: "Certik",
      type: "Security Auditor",
      description: "Smart contract security audits and monitoring",
      logo: "fas fa-shield-check",
      status: "Active"
    }
  ];

  const submitPartnership = useMutation({
    mutationFn: async (formData: typeof partnershipForm) => {
      // In production, this would submit to a partnership API endpoint
      await new Promise(resolve => setTimeout(resolve, 2000));
      return { success: true, message: "Partnership application submitted successfully" };
    },
    onSuccess: () => {
      toast({
        title: "Application Submitted",
        description: "We'll review your partnership proposal and get back to you within 48 hours.",
      });
      setPartnershipForm({
        companyName: "",
        contactPerson: "",
        email: "",
        partnershipType: "",
        description: "",
        website: "",
        expectedVolume: ""
      });
    },
    onError: () => {
      toast({
        title: "Submission Failed",
        description: "Unable to submit your application. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = () => {
    if (!partnershipForm.companyName || !partnershipForm.email || !partnershipForm.partnershipType) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    submitPartnership.mutate(partnershipForm);
  };

  return (
    <div className="py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Partner with BitNest</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Join our growing ecosystem of partners and unlock new opportunities in the decentralized finance space.
          </p>
        </div>

        {/* Partnership Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          <div className="bg-bitnest-surface rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-handshake text-bitnest-primary text-xl"></i>
            </div>
            <div className="text-2xl font-bold text-bitnest-accent mb-2">50+</div>
            <div className="text-gray-400">Active Partners</div>
          </div>

          <div className="bg-bitnest-surface rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-bitnest-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-globe text-bitnest-secondary text-xl"></i>
            </div>
            <div className="text-2xl font-bold text-bitnest-accent mb-2">25+</div>
            <div className="text-gray-400">Countries Covered</div>
          </div>

          <div className="bg-bitnest-surface rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-bitnest-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-dollar-sign text-bitnest-accent text-xl"></i>
            </div>
            <div className="text-2xl font-bold text-bitnest-accent mb-2">$50M+</div>
            <div className="text-gray-400">Partner Volume</div>
          </div>

          <div className="bg-bitnest-surface rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-rocket text-bitnest-primary text-xl"></i>
            </div>
            <div className="text-2xl font-bold text-bitnest-accent mb-2">98%</div>
            <div className="text-gray-400">Success Rate</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Partnership Application Form */}
          <div>
            <h2 className="text-3xl font-bold mb-8">Apply for Partnership</h2>
            <Card className="bg-bitnest-surface border-bitnest-primary/20">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="companyName" className="text-gray-300 mb-2 block">
                        Company Name *
                      </Label>
                      <Input
                        id="companyName"
                        value={partnershipForm.companyName}
                        onChange={(e) => setPartnershipForm({...partnershipForm, companyName: e.target.value})}
                        placeholder="Enter company name"
                        className="bg-bitnest-dark border-bitnest-primary/30 text-white focus:border-bitnest-primary"
                      />
                    </div>

                    <div>
                      <Label htmlFor="contactPerson" className="text-gray-300 mb-2 block">
                        Contact Person
                      </Label>
                      <Input
                        id="contactPerson"
                        value={partnershipForm.contactPerson}
                        onChange={(e) => setPartnershipForm({...partnershipForm, contactPerson: e.target.value})}
                        placeholder="Enter contact person"
                        className="bg-bitnest-dark border-bitnest-primary/30 text-white focus:border-bitnest-primary"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email" className="text-gray-300 mb-2 block">
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={partnershipForm.email}
                        onChange={(e) => setPartnershipForm({...partnershipForm, email: e.target.value})}
                        placeholder="Enter email address"
                        className="bg-bitnest-dark border-bitnest-primary/30 text-white focus:border-bitnest-primary"
                      />
                    </div>

                    <div>
                      <Label htmlFor="website" className="text-gray-300 mb-2 block">
                        Website
                      </Label>
                      <Input
                        id="website"
                        value={partnershipForm.website}
                        onChange={(e) => setPartnershipForm({...partnershipForm, website: e.target.value})}
                        placeholder="https://yourcompany.com"
                        className="bg-bitnest-dark border-bitnest-primary/30 text-white focus:border-bitnest-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-gray-300 mb-2 block">
                      Partnership Type *
                    </Label>
                    <Select value={partnershipForm.partnershipType} onValueChange={(value) => setPartnershipForm({...partnershipForm, partnershipType: value})}>
                      <SelectTrigger className="bg-bitnest-dark border-bitnest-primary/30 text-white focus:border-bitnest-primary">
                        <SelectValue placeholder="Select partnership type" />
                      </SelectTrigger>
                      <SelectContent className="bg-bitnest-dark border-bitnest-primary/30">
                        {partnershipTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value} className="text-white hover:bg-bitnest-primary/10">
                            <div>
                              <div className="font-medium">{type.label}</div>
                              <div className="text-sm text-gray-400">{type.description}</div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="expectedVolume" className="text-gray-300 mb-2 block">
                      Expected Volume (USD)
                    </Label>
                    <Input
                      id="expectedVolume"
                      value={partnershipForm.expectedVolume}
                      onChange={(e) => setPartnershipForm({...partnershipForm, expectedVolume: e.target.value})}
                      placeholder="Enter expected monthly volume"
                      className="bg-bitnest-dark border-bitnest-primary/30 text-white focus:border-bitnest-primary"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description" className="text-gray-300 mb-2 block">
                      Partnership Description
                    </Label>
                    <Textarea
                      id="description"
                      value={partnershipForm.description}
                      onChange={(e) => setPartnershipForm({...partnershipForm, description: e.target.value})}
                      placeholder="Describe your partnership proposal and how it benefits both parties..."
                      className="bg-bitnest-dark border-bitnest-primary/30 text-white focus:border-bitnest-primary min-h-[120px]"
                      rows={5}
                    />
                  </div>

                  <Button 
                    onClick={handleSubmit}
                    disabled={submitPartnership.isPending}
                    className="w-full bg-gradient-to-r from-bitnest-primary to-bitnest-secondary text-black font-semibold text-lg py-3 hover:shadow-lg transition-all duration-300"
                  >
                    {submitPartnership.isPending ? (
                      <>
                        <i className="fas fa-spinner fa-spin mr-2"></i>
                        Submitting Application...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-paper-plane mr-2"></i>
                        Submit Partnership Application
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Partner Benefits */}
          <div>
            <h2 className="text-3xl font-bold mb-8">Partnership Benefits</h2>
            <div className="space-y-4">
              {partnerBenefits.map((benefit, index) => (
                <div key={index} className="bg-bitnest-surface rounded-2xl p-6 hover:bg-bitnest-primary/5 transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 ${benefit.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <i className={`${benefit.icon} text-xl`}></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">{benefit.title}</h4>
                      <p className="text-gray-400">{benefit.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Current Partners */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Our Partners</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentPartners.map((partner, index) => (
              <Card key={index} className="bg-bitnest-surface border-bitnest-primary/20 hover:border-bitnest-primary/50 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className={`${partner.logo} text-bitnest-primary text-2xl`}></i>
                  </div>
                  <h3 className="font-bold text-lg mb-2">{partner.name}</h3>
                  <div className="text-bitnest-accent text-sm font-semibold mb-2">{partner.type}</div>
                  <p className="text-gray-400 text-sm mb-4">{partner.description}</p>
                  <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs">
                    {partner.status}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-bitnest-surface rounded-3xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Need More Information?</h2>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Our partnership team is available to discuss custom solutions and answer any questions you may have.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="w-12 h-12 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-envelope text-bitnest-primary text-xl"></i>
              </div>
              <h4 className="font-semibold mb-2">Email Us</h4>
              <a href="mailto:partnerships@bitnest.finance" className="text-bitnest-accent hover:text-bitnest-secondary transition-colors">
                partnerships@bitnest.finance
              </a>
            </div>

            <div>
              <div className="w-12 h-12 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fab fa-telegram text-bitnest-primary text-xl"></i>
              </div>
              <h4 className="font-semibold mb-2">Telegram</h4>
              <a href="https://t.me/BitNestPartners" target="_blank" rel="noopener noreferrer" className="text-bitnest-accent hover:text-bitnest-secondary transition-colors">
                @BitNestPartners
              </a>
            </div>

            <div>
              <div className="w-12 h-12 bg-bitnest-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-calendar text-bitnest-primary text-xl"></i>
              </div>
              <h4 className="font-semibold mb-2">Schedule Call</h4>
              <a href="#calendar" className="text-bitnest-accent hover:text-bitnest-secondary transition-colors">
                Book a Meeting
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
