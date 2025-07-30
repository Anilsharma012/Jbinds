import { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Clock, User, Phone, Building, MessageSquare, Eye, Check } from 'lucide-react';

interface EmailData {
  id: string;
  type: string;
  subject: string;
  companyName?: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  message?: string;
  createdAt: string;
  status: string;
}

interface FullEmail {
  _id: string;
  recipient: string;
  subject: string;
  type: string;
  formData: any;
  htmlContent: string;
  status: string;
  createdAt: string;
}

export default function EmailAdmin() {
  const [emails, setEmails] = useState<EmailData[]>([]);
  const [selectedEmail, setSelectedEmail] = useState<FullEmail | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchEmails = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/get-emails');
      setEmails(response.data.emails);
    } catch (error) {
      console.error('Failed to fetch emails:', error);
      alert('Failed to fetch emails');
    } finally {
      setLoading(false);
    }
  };

  const viewEmailDetails = async (emailId: string) => {
    try {
      const response = await axios.get(`/api/get-email/${emailId}`);
      setSelectedEmail(response.data.email);
    } catch (error) {
      console.error('Failed to fetch email details:', error);
      alert('Failed to fetch email details');
    }
  };

  const markAsDelivered = async (emailId: string) => {
    try {
      await axios.post(`/api/mark-delivered/${emailId}`);
      alert('Email marked as delivered!');
      fetchEmails(); // Refresh list
      setSelectedEmail(null);
    } catch (error) {
      console.error('Failed to mark email as delivered:', error);
      alert('Failed to mark email as delivered');
    }
  };

  useEffect(() => {
    fetchEmails();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Email Admin Panel</h1>
          <p className="text-gray-600">All quote and contact form submissions for sharmaishwar970@gmail.com</p>
          <Button onClick={fetchEmails} className="mt-4" disabled={loading}>
            {loading ? 'Loading...' : 'Refresh Emails'}
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Email List */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Mail className="h-5 w-5" />
                  <span>Recent Submissions ({emails.length})</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {emails.map((email) => (
                    <div
                      key={email.id}
                      className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer"
                      onClick={() => viewEmailDetails(email.id)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-sm">{email.subject}</h3>
                        <span className={`px-2 py-1 rounded text-xs ${
                          email.status === 'delivered' ? 'bg-green-100 text-green-800' :
                          email.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {email.status}
                        </span>
                      </div>
                      
                      <div className="space-y-1 text-sm text-gray-600">
                        {email.companyName && (
                          <div className="flex items-center space-x-2">
                            <Building className="h-4 w-4" />
                            <span>{email.companyName}</span>
                          </div>
                        )}
                        {email.contactPerson && (
                          <div className="flex items-center space-x-2">
                            <User className="h-4 w-4" />
                            <span>{email.contactPerson}</span>
                          </div>
                        )}
                        {email.phone && (
                          <div className="flex items-center space-x-2">
                            <Phone className="h-4 w-4" />
                            <span>{email.phone}</span>
                          </div>
                        )}
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4" />
                          <span>{formatDate(email.createdAt)}</span>
                        </div>
                      </div>
                      
                      <div className="mt-2 flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            viewEmailDetails(email.id);
                          }}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                  
                  {emails.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      No emails found. Submit a quote or contact form to see emails here.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Email Details */}
          <div>
            {selectedEmail ? (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Email Details</span>
                    {selectedEmail.status === 'pending' && (
                      <Button
                        onClick={() => markAsDelivered(selectedEmail._id)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Check className="h-4 w-4 mr-1" />
                        Mark Delivered
                      </Button>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <label className="font-semibold text-sm text-gray-700">Subject:</label>
                      <p className="text-sm">{selectedEmail.subject}</p>
                    </div>
                    
                    <div>
                      <label className="font-semibold text-sm text-gray-700">Type:</label>
                      <p className="text-sm capitalize">{selectedEmail.type}</p>
                    </div>
                    
                    <div>
                      <label className="font-semibold text-sm text-gray-700">Submitted On:</label>
                      <p className="text-sm">{formatDate(selectedEmail.createdAt)}</p>
                    </div>
                    
                    <div>
                      <label className="font-semibold text-sm text-gray-700">Form Data:</label>
                      <div className="bg-gray-50 p-3 rounded mt-1">
                        <pre className="text-xs text-gray-700 whitespace-pre-wrap">
                          {JSON.stringify(selectedEmail.formData, null, 2)}
                        </pre>
                      </div>
                    </div>
                    
                    <div>
                      <label className="font-semibold text-sm text-gray-700">Email Content:</label>
                      <div 
                        className="border p-3 rounded mt-1 bg-white"
                        dangerouslySetInnerHTML={{ __html: selectedEmail.htmlContent }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center py-8 text-gray-500">
                    <Mail className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>Select an email to view details</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
